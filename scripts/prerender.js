// Pokreće se sam nakon "npm run build".
// 1) CSS stavi u sam HTML (ne čeka se posebna datoteka)
// 2) Za svaku stranicu napravi gotov HTML (index.html, kontakt.html ...), pa se vidi i prije nego se učita JavaScript
// 3) shell.html = prazna stranica za sve ostale adrese (vidi public/_redirects)
// 4) makne datoteke koje stranica ne koristi (originalne slike; na školskom poslužitelju i one za Netlify/Google)
const fs = require("fs");
const path = require("path");
const { Writable } = require("stream");

process.env.NODE_ENV = "production";
const babel = require("@babel/core"); // dolazi uz react-scripts

const korijen = path.join(__dirname, "..");
const src = path.join(korijen, "src") + path.sep;
const build = path.join(korijen, "build");

// Da Node zna učitati React komponente iz src/
const obicniJs = require.extensions[".js"];
require.extensions[".js"] = (modul, datoteka) => {
    if (!datoteka.startsWith(src)) return obicniJs(modul, datoteka);
    const { code } = babel.transformFileSync(datoteka, {
        babelrc: false,
        configFile: false,
        presets: [
            ["@babel/preset-env", { targets: { node: "current" }, modules: "commonjs" }],
            ["@babel/preset-react", { runtime: "automatic" }],
        ],
    });
    modul._compile(code, datoteka);
};
require.extensions[".css"] = () => {};

const React = require("react");
const { renderToPipeableStream } = require("react-dom/server");
const { StaticRouter } = require("react-router-dom");
// Mapa iz "homepage" u package.json (npr. "/pa3k64"), isto kao u buildu
const { homepage } = require("../package.json");
process.env.PUBLIC_URL = homepage ? new URL(homepage, "http://x").pathname.replace(/\/$/, "") : "";
const BAZA = process.env.PUBLIC_URL;
const App = require("../src/App").default;
const { STRANICE } = require("../src/stranice");

const zaHtml = t => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function zamijeni(tekst, sto, cime) {
    if (!sto.test(tekst)) throw new Error("U build/index.html nema: " + sto);
    return tekst.replace(sto, () => cime);
}

function html(adresa) {
    return new Promise((ok, greska) => {
        let tekst = "";
        const izlaz = new Writable({
            write(dio, _, dalje) { tekst += dio.toString(); dalje(); },
            final(dalje) { ok(tekst); dalje(); },
        });
        const stream = renderToPipeableStream(
            React.createElement(StaticRouter, { location: BAZA + adresa, basename: BAZA || undefined }, React.createElement(App)),
            { progressiveChunkSize: Infinity, onAllReady() { stream.pipe(izlaz); }, onError: greska }
        );
    });
}

async function main() {
    let predlozak = fs.readFileSync(path.join(build, "index.html"), "utf8");

    predlozak = predlozak.replace(/<link href="[^"]*?(\/static\/css\/[^"]+)" rel="stylesheet">/, (_, css) =>
        "<style>" + fs.readFileSync(path.join(build, css), "utf8").replace(/\/\*#.*?\*\//g, "") + "</style>");
    if (!predlozak.includes('<div id="root"></div>') || predlozak.includes('rel="stylesheet"')) {
        throw new Error("build/index.html ne izgleda kako prerender očekuje");
    }
    // ard.json se u mapi ne objavljuje (vidi pocisti), pa ni poveznica na njega
    if (BAZA) predlozak = zamijeni(predlozak, /<link rel="ard"[^>]*>/, "");
    fs.writeFileSync(path.join(build, "shell.html"), predlozak);

    // Školski poslužitelj: stranica je u mapi, a https možda ne postoji
    if (BAZA) {
        const ht = path.join(build, ".htaccess");
        let tekst = fs.readFileSync(ht, "utf8").replace(/\r\n/g, "\n");
        tekst = zamijeni(tekst, /# 1\) Uvijek https\n/, "# 1) https preskočen – školski poslužitelj ga možda nema\n");
        tekst = zamijeni(tekst, /  RewriteCond %\{HTTPS\} off\n[^\n]*\n[^\n]*\[L,R=301\]\n\n/, "");
        tekst = zamijeni(tekst, /  RewriteEngine On\n/, "  RewriteEngine On\n  RewriteBase " + BAZA + "/\n");
        fs.writeFileSync(ht, tekst);
    }

    for (const [adresa, { naslov, opis }] of Object.entries(STRANICE)) {
        // React na početak doda <link rel="preload"> za slike – njima nije mjesto u #root
        const tijelo = (await html(adresa)).replace(/^(<link [^>]*>)+/, "");
        const datoteka = adresa === "/" ? "index.html" : adresa.slice(1) + ".html";
        let stranica = zamijeni(predlozak, /<title>[^<]*<\/title>/, "<title>" + zaHtml(naslov) + "</title>");
        stranica = zamijeni(stranica, /<meta name="description" content="[^"]*"\/?>/, '<meta name="description" content="' + zaHtml(opis) + '"/>');
        stranica = zamijeni(stranica, /<div id="root"><\/div>/, '<div id="root" data-adresa="' + adresa + '">' + tijelo + "</div>");
        fs.writeFileSync(path.join(build, datoteka), stranica);
        console.log("prerender:", datoteka, Math.round(tijelo.length / 1024), "KB");
    }
}

function pocisti() {
    const makni = ["asset-manifest.json", "slike/hero-glazura.jpg", "slike/logo-rf.webp"];
    for (const f of fs.readdirSync(path.join(build, "galerija"))) if (f.endsWith(".jpg")) makni.push("galerija/" + f);
    // u mapi (npr. /gzagorec) ove ne rade ništa – rade samo na glavnoj adresi ili na Netlifyju
    if (BAZA) makni.push("_headers", "_redirects", "ard.json", "llms.txt", "robots.txt");
    for (const f of makni) fs.rmSync(path.join(build, f), { force: true });
}

main().then(pocisti).catch(e => { console.error(e); process.exit(1); });
