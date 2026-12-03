// Iz Bootstrapa ostavlja samo CSS za klase koje se koriste u src/ -> src/bootstrap-mini.css
// Pokreće se sam prije "npm start" i "npm run build".
// Ako tijekom "npm start" dodaš novu Bootstrap klasu, ponovno pokreni "npm start".
const fs = require("fs");
const path = require("path");
const postcss = require("postcss"); // dolazi uz react-scripts

const src = path.join(__dirname, "../src");
const izlaz = path.join(src, "bootstrap-mini.css");

// klase koje Bootstrap / React Router dodaju tek u pregledniku
const koristi = new Set(["show", "collapsing", "collapsed", "active", "disabled"]);

function citaj(mapa) {
    for (const f of fs.readdirSync(mapa, { withFileTypes: true })) {
        const puna = path.join(mapa, f.name);
        if (f.isDirectory()) citaj(puna);
        else if (/\.jsx?$/.test(f.name)) {
            for (const rijec of fs.readFileSync(puna, "utf8").split(/[^\w-]+/)) koristi.add(rijec);
        }
    }
}
citaj(src);

function treba(selektor) {
    const klase = selektor.replace(/:not\([^)]*\)/g, "").match(/\.-?[_a-zA-Z][\w-]*/g) || [];
    return klase.every(k => koristi.has(k.slice(1)));
}

const css = postcss.parse(fs.readFileSync(require.resolve("bootstrap/dist/css/bootstrap.css"), "utf8"));

css.walkRules(rule => {
    if (rule.parent.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
    const ostaju = rule.selectors.filter(treba);
    if (ostaju.length) rule.selectors = ostaju;
    else rule.remove();
});

css.walkComments(c => { if (!c.text.startsWith("!")) c.remove(); });

// @media blokovi koji su ostali prazni, i nekorištene animacije
css.walkAtRules("media", m => { if (!m.nodes.length) m.remove(); });
const animacije = [];
css.walkDecls(/^animation/, d => { animacije.push(d.value); });
css.walkAtRules(/keyframes$/, k => { if (!animacije.some(a => a.includes(k.params))) k.remove(); });

fs.writeFileSync(izlaz, css.toString());
console.log("bootstrap-mini.css:", Math.round(fs.statSync(izlaz).size / 1024), "KB");
