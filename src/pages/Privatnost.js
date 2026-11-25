// Pravila privatnosti za R&F obrt za građevinarstvo.
// PRIJE OBJAVE: upiši OIB obrta (mjesto označeno s [OIB]).

function Privatnost(){

    return (
      <>
      <div className="naslov-stranice">
        <div className="container">
          <p className="nadnaslov">Zaštita osobnih podataka</p>
          <h1>Pravila privatnosti</h1>
        </div>
      </div>

      <div className="container stranica">
        <div className="row">
          <div className="col-lg-8 m-auto">
            <div className="box tekst-stranice">
              <p className="datum">Vrijedi od: 11. studenoga 2026.</p>

              <h2>1. Tko obrađuje vaše podatke</h2>
              <p>Voditelj obrade osobnih podataka je <strong>R&F obrt za građevinarstvo</strong>, Medvejska ulica 2, 10040 Zagreb, OIB: [OIB]. Za sva pitanja o vašim podacima javite nam se na <a href="mailto:glazurestrojne@gmail.com">glazurestrojne@gmail.com</a> ili na <a href="tel:+385977112054">+385 97 711 2054</a> / <a href="tel:+385916211235">+385 91 621 1235</a>.</p>

              <h2>2. Koje podatke prikupljamo</h2>
              <p>Prikupljamo samo podatke koje nam sami pošaljete kad tražite ponudu ili nas kontaktirate:</p>
              <ul>
                <li>ime i prezime,</li>
                <li>broj telefona i e-mail adresu,</li>
                <li>podatke o radovima: mjesto, površinu, debljinu glazure i ostalo što upišete u poruku.</li>
              </ul>
              <p>Kad pošaljete upit preko obrasca na stranici Kontakt, podaci se prenose putem usluge <a href="https://formsubmit.co" target="_blank" rel="noreferrer">FormSubmit</a> (formsubmit.co), koja nam ih prosljeđuje na e-mail. Sama stranica podatke ne sprema.</p>

              <h2>3. Zašto koristimo vaše podatke</h2>
              <ul>
                <li>da odgovorimo na vaš upit i pošaljemo ponudu,</li>
                <li>da dogovorimo izlazak na teren i izvođenje radova,</li>
                <li>za izdavanje računa i ispunjavanje zakonskih obveza.</li>
              </ul>
              <p>Pravna osnova je vaš zahtjev za ponudom i priprema ugovora (čl. 6. st. 1. b) Opće uredbe o zaštiti podataka – GDPR), a za račune zakonska obveza (čl. 6. st. 1. c) GDPR).</p>

              <h2>4. Koliko dugo čuvamo podatke</h2>
              <p>Upite na koje nije uslijedio posao čuvamo najdulje 12 mjeseci. Podatke vezane uz izvedene radove i račune čuvamo onoliko dugo koliko to propisuju zakoni o računovodstvu i porezu.</p>

              <h2>5. S kim dijelimo podatke</h2>
              <p>Vaše podatke ne prodajemo i ne dajemo drugima za oglašavanje. Mogu ih vidjeti samo pružatelji usluga koje koristimo za rad – FormSubmit (prosljeđivanje upita s obrasca), Google (e-mail) i knjigovodstvo – te državna tijela kad to zakon traži.</p>

              <h2>6. Vaša prava</h2>
              <p>Imate pravo zatražiti uvid u svoje podatke, ispravak, brisanje, ograničenje obrade i prijenos podataka te uložiti prigovor na obradu. Zahtjev nam pošaljite e-mailom. Ako smatrate da su vam prava povrijeđena, možete se obratiti Agenciji za zaštitu osobnih podataka (AZOP), <a href="https://azop.hr" target="_blank" rel="noreferrer">azop.hr</a>.</p>

              <h2>7. Kolačići</h2>
              <p>Kako stranica koristi kolačiće opisano je u <a href="/kolacici">Politici kolačića</a>.</p>

              <h2>8. Izmjene</h2>
              <p>Ova pravila možemo povremeno ažurirati. Važeća verzija uvijek je objavljena na ovoj stranici.</p>
            </div>
          </div>
        </div>
      </div>
      </>
    )
}

export default Privatnost;
