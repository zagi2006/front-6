import { useState, useEffect } from "react";
import { javno } from "../adresa";

export const WP_URL = "";
const KATEGORIJA_SLUG = "galerija";

const lokalniRadovi = [
    { naslov: "Kuća – svježa glazura", vrsta: "Stanovi i kuće", slika: "/galerija/svjeza-glazura-hodnik-800.webp", velika: "/galerija/svjeza-glazura-hodnik-1600.webp", opis: "Tek ugrađena strojna glazura u prizemlju, uz stubište i rubne trake." },
    { naslov: "Soba – gotova glazura", vrsta: "Stanovi i kuće", slika: "/galerija/gotova-glazura-soba-800.webp", velika: "/galerija/gotova-glazura-soba-1600.webp", opis: "Osušena, ravna glazura spremna za parket ili pločice." },
    { naslov: "Terasa – gotova glazura", vrsta: "Terase i balkoni", slika: "/galerija/terasa-poslije-800.webp", velika: "/galerija/terasa-poslije-1600.webp", opis: "Strojna glazura na natkrivenoj terasi, spremna za završni sloj." },
    { naslov: "Terasa – priprema", vrsta: "Terase i balkoni", slika: "/galerija/terasa-prije-800.webp", velika: "/galerija/terasa-prije-1600.webp", opis: "Rubne trake i PE folija prije ugradnje glazure." },
    { naslov: "Potkrovlje – gotova glazura", vrsta: "Stanovi i kuće", slika: "/galerija/potkrovlje-glazura-800.webp", velika: "/galerija/potkrovlje-glazura-1600.webp", opis: "Velika prostorija u potkrovlju s ravnom strojnom glazurom i rubnim trakama uz zidove." },
    { naslov: "Hodnik – svježa glazura", vrsta: "Stanovi i kuće", slika: "/galerija/hodnik-glazura-800.webp", velika: "/galerija/hodnik-glazura-1600.webp", opis: "Tek zaglađena glazura u dugom hodniku, rubovi zaštićeni trakom." },
    { naslov: "Soba – zaglađena glazura", vrsta: "Stanovi i kuće", slika: "/galerija/soba-glazura-balkon-800.webp", velika: "/galerija/soba-glazura-balkon-1600.webp", opis: "Strojno zaglađena glazura u sobi s izlazom na balkon." },
    { naslov: "Glazura preko podnog grijanja", vrsta: "Podno grijanje", slika: "/galerija/podno-grijanje-ugradnja-800.webp", velika: "/galerija/podno-grijanje-ugradnja-1600.webp", opis: "Materijal ide crijevom izravno preko cijevi podnog grijanja." },
    { naslov: "Ravnanje glazure letvom", vrsta: "Podno grijanje", slika: "/galerija/ravnanje-glazure-800.webp", velika: "/galerija/ravnanje-glazure-1600.webp", opis: "Poravnavanje svježe glazure letvom prije zaglađivanja." },
    { naslov: "Strojno zaglađivanje", vrsta: "", slika: "/galerija/strojno-zagladivanje-800.webp", velika: "/galerija/strojno-zagladivanje-1600.webp", opis: "Zaglađivanje glazure strojem za ravnu i čvrstu površinu." },
    { naslov: "Naš stroj za glazuru", vrsta: "", slika: "/galerija/stroj-za-glazuru-800.webp", velika: "/galerija/stroj-za-glazuru-1600.webp", opis: "Mješalica i pumpa za strojnu glazuru – materijal ide crijevom ravno na mjesto ugradnje." },
];

// WordPress šalje naslove i sažetke kao HTML (npr. "&#8211;" i <p>) – pretvori u običan tekst
function tekst(html) {
    const doc = new DOMParser().parseFromString(html || "", "text/html");
    return doc.body.textContent.trim();
}

// Jedna WordPress objava -> jedan rad
function izObjave(post) {
    const media = post._embedded?.["wp:featuredmedia"]?.[0];
    const velicine = media?.media_details?.sizes || {};
    const slika = (velicine.large || velicine.medium_large || {}).source_url || media?.source_url || "";

    // vrsta = prva kategorija objave koja nije sama "Galerija"
    const kategorije = post._embedded?.["wp:term"]?.[0] || [];
    const vrsta = kategorije.find(k => k.slug !== KATEGORIJA_SLUG);

    return {
        naslov: tekst(post.title.rendered),
        opis: tekst(post.excerpt.rendered),
        slika: slika,
        vrsta: vrsta ? tekst(vrsta.name) : "",
    };
}

// Hook: vraća listu radova (prvo lokalne, a kad stignu – one iz WordPressa)
export function useRadovi() {
    const [radovi, setRadovi] = useState(lokalniRadovi);

    useEffect(() => {
        if (!WP_URL) return;

        fetch(WP_URL + "/categories?slug=" + KATEGORIJA_SLUG + "&_fields=id")
            .then(res => res.json())
            .then(data => {
                if (!data.length) throw new Error("Nema kategorije '" + KATEGORIJA_SLUG + "' u WordPressu");
                return fetch(WP_URL + "/posts?categories=" + data[0].id + "&_embed&per_page=100");
            })
            .then(res => res.json())
            .then(data => {
                const izWp = data.map(izObjave).filter(rad => rad.slika);
                if (izWp.length) setRadovi(izWp);
            })
            .catch(err => console.error("Galerija iz WordPressa nije učitana:", err));
    }, []);

    return radovi;
}

// Manje verzije lokalnih slika (scripts/slike.py) – preglednik uzme najmanju koja je dovoljno oštra
export function velicineSlike(rad) {
    if (!rad.slika.startsWith("/galerija/")) return undefined;
    const ime = javno(rad.slika.replace("-800.webp", ""));
    return ime + "-480.webp 480w, " + ime + "-680.webp 680w, " + ime + "-800.webp 800w";
}

// Velika slika kad se klikne u galeriji
export function velikaSlika(rad) {
    return rad.velika ? javno(rad.velika) : slikaRada(rad);
}

// Kad rad nema svoju sliku, prikaži sivu zamjensku
export function slikaRada(rad) {
    if (rad.slika) return javno(rad.slika);
    return "https://placehold.co/600x800/33312d/8a867f?text=Fotografija";
}
