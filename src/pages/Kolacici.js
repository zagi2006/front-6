import { Link } from "react-router-dom";

function Kolacici(){

    return (
      <>
      <div className="naslov-stranice">
        <div className="container">
          <p className="nadnaslov">Kolačići na stranici</p>
          <h1>Politika kolačića</h1>
        </div>
      </div>

      <div className="container stranica">
        <div className="row">
          <div className="col-lg-8 m-auto">
            <div className="box tekst-stranice">
              <p className="datum">Vrijedi od: 11. studenoga 2026.</p>

              <h2>Što su kolačići</h2>
              <p>Kolačići (eng. cookies) su male tekstualne datoteke koje web stranica sprema u vaš preglednik, npr. da zapamti postavke ili da prati posjete.</p>

              <h2>Koristi li ova stranica kolačiće</h2>
              <p>Stranica R&F strojnih glazura <strong>ne koristi kolačiće za praćenje, analitiku ni oglašavanje</strong> i sama ne sprema kolačiće u vaš preglednik. Iznimka je YouTube video u Galeriji, i to tek kad ga pokrenete (vidi ispod).</p>

              <h2>Vanjski sadržaj</h2>
              <p>Za prikaz slova (fontova) stranica koristi uslugu Google Fonts. Pri učitavanju fontova vaš preglednik se spaja na Googleove poslužitelje, koji pritom vide vašu IP adresu. Više o tome: <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Googleova pravila privatnosti</a>.</p>
              <p>Ikonica za Facebook i poveznica na adresu (Google Karte) obične su poveznice – te stranice učitavaju se tek kad na njih kliknete i tada vrijede njihova pravila o kolačićima.</p>
              <p>Na stranici Galerija nalazi se video s YouTubea. Koristimo YouTubeov način s pojačanom privatnošću (youtube-nocookie.com): YouTube ne sprema kolačiće dok ne pokrenete video, a nakon pokretanja vrijede <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">Googleova pravila privatnosti</a>.</p>
              <p>Upit s obrasca na stranici Kontakt šalje se usluzi FormSubmit, koja nam ga prosljeđuje e-mailom. Pritom se u vaš preglednik ne spremaju kolačići.</p>

              <h2>Kako upravljati kolačićima</h2>
              <p>Kolačiće možete u svakom trenutku pregledati i obrisati u postavkama svog preglednika (Chrome, Firefox, Safari, Edge, Brave…).</p>

              <h2>Kontakt</h2>
              <p>Za pitanja o kolačićima i privatnosti pišite nam na <a href="mailto:glazurestrojne@gmail.com">glazurestrojne@gmail.com</a>. Više o obradi osobnih podataka pročitajte u <Link to="/privatnost">Pravilima privatnosti</Link>.</p>
            </div>
          </div>
        </div>
      </div>
      </>
    )
}

export default Kolacici;
