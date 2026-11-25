import { useState, useEffect } from "react";

export const WP_URL = "";
const KATEGORIJA_SLUG = "galerija";

const lokalniRadovi = [
    { naslov: "Kuća – svježa glazura", vrsta: "Stanovi i kuće", slika: "/galerija/svjeza-glazura-hodnik.jpg", opis: "Tek ugrađena strojna glazura u prizemlju, uz stubište i rubne trake." },
    { naslov: "Soba – gotova glazura", vrsta: "Stanovi i kuće", slika: "/galerija/gotova-glazura-soba.jpg", opis: "Osušena, ravna glazura spremna za parket ili pločice." },
    { naslov: "Terasa – gotova glazura", vrsta: "Terase i balkoni", slika: "/galerija/terasa-poslije.jpg", opis: "Strojna glazura na natkrivenoj terasi, spremna za završni sloj." },
    { naslov: "Terasa – priprema", vrsta: "Terase i balkoni", slika: "/galerija/terasa-prije.jpg", opis: "Rubne trake i PE folija prije ugradnje glazure." },
    { naslov: "Naš stroj za glazuru", vrsta: "", slika: "/galerija/stroj-za-glazuru.jpg", opis: "Mješalica i pumpa za strojnu glazuru – materijal ide crijevom ravno na mjesto ugradnje." },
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

// Kad rad nema svoju sliku, prikaži sivu zamjensku
export function slikaRada(rad) {
    if (rad.slika) return rad.slika;
    return "https://placehold.co/600x800/33312d/8a867f?text=Fotografija";
}
