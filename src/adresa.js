// Mapa u kojoj stranica živi na poslužitelju – dolazi iz "homepage" u package.json (sada "/pa3k64").
// Za stranicu na glavnoj adresi (npr. Netlify) obriši "homepage" iz package.json.
export const BAZA = process.env.PUBLIC_URL || "";

// "/galerija/slika.webp" -> "/pa3k64/galerija/slika.webp" (adrese koje počinju s http ostaju iste)
export function javno(putanja) {
    return putanja && putanja.startsWith("/") ? BAZA + putanja : putanja;
}
