import { useState } from "react";
import { Link } from "react-router-dom";
import PrijePoslije from "../components/PrijePoslije";
import VideoBlok from "../components/VideoBlok";
import { useRadovi, slikaRada, velicineSlike, velikaSlika } from "../components/radovi";

function Reference(){

    // Radovi iz WordPressa (ili lokalni dok WordPress nije spojen) – vidi components/radovi.js
    const radovi = useRadovi();

    const [selectedVrsta, setSelectedVrsta] = useState("");
    const [otvorenaSlika, setOtvorenaSlika] = useState(null);

    // Kategorije za filter — samo one koje stvarno imaju radove (prazne se ne prikazuju)
    const vrste = [...new Set(radovi.map(rad => rad.vrsta).filter(Boolean))];

    // Filter
    const prikaz = radovi.filter(rad => selectedVrsta === "" || rad.vrsta === selectedVrsta);

    return (
      <>
      <div className="naslov-stranice">
        <div className="container">
          <p className="nadnaslov">Galerija slika – pogledajte naše projekte</p>
          <h1>Naši radovi</h1>
        </div>
      </div>

      <div className="galerija">
        <div className="container">

          <div className="row align-items-center prije-poslije-blok">
            <div className="col-lg-8">
              <PrijePoslije prije="/galerija/terasa-prije" poslije="/galerija/terasa-poslije" />
            </div>
            <div className="col-lg-4">
              <p className="nadnaslov">Prije / poslije</p>
              <h2>Terasa – od folije do gotove glazure</h2>
              <p>Rubne trake, PE folija i mješavina spremna za ugradnju – zatim gotova, poravnata strojna glazura.</p>
              <p><strong>Pomaknite klizač ispod slike.</strong></p>
            </div>
          </div>

          {/* Video — kako se postavlja glazura */}
          <div className="row align-items-center prije-poslije-blok video-blok">
            <div className="col-lg-8">
              <VideoBlok />
            </div>
            <div className="col-lg-4">
              <p className="nadnaslov">Video</p>
              <h2>Kako postavljamo strojnu glazuru</h2>
              <p>Od miješanja materijala i razastiranja po mreži, preko ravnanja letvom i strojnog zaglađivanja, do gotove podloge spremne za završni pod.</p>
              <p><strong>Cijeli postupak u minuti.</strong></p>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4">
              <select
                className="form-select"
                value={selectedVrsta}
                onChange={e => setSelectedVrsta(e.target.value)}
              >
                <option value="">Svi radovi</option>
                {
                  vrste.map(vrsta => {
                    return <option key={vrsta} value={vrsta}>{vrsta}</option>
                  })
                }
              </select>
            </div>
          </div>

          <div className="row">
            {
              prikaz.map(rad => {
                return (
                  <div className="col-6 col-md-4 col-lg-3" key={rad.naslov}>
                    <div className="galerija-slika" onClick={() => setOtvorenaSlika(rad)}>
                      <img src={slikaRada(rad)} srcSet={velicineSlike(rad)} sizes="(max-width: 767px) 320px, 533px" alt={rad.naslov} width="800" height="600" loading="lazy" />
                      <p>{rad.naslov}</p>
                    </div>
                  </div>
                )
              })
            }
          </div>

          <p className="text-center mt-4">
            Imate sličan projekt? <Link to="/kontakt">Zatražite ponudu</Link>
          </p>
        </div>

        {/* Velika slika – klik bilo gdje zatvara */}
        {otvorenaSlika && (
          <div className="velika-slika" onClick={() => setOtvorenaSlika(null)}>
            <img src={velikaSlika(otvorenaSlika)} alt={otvorenaSlika.naslov} />
            <p>{otvorenaSlika.naslov} – {otvorenaSlika.opis}</p>
          </div>
        )}
      </div>
      </>
    )
}

export default Reference;
