import { Link } from "react-router-dom";
import NaslovSekcije from "../components/NaslovSekcije";
import { useRadovi, slikaRada, velicineSlike } from "../components/radovi";

const usluge = [
  { naslov: "Strojna glazura", opis: "Strojno miješanje i ugradnja cementne glazure – ravna i čvrsta podloga za pločice, parket ili laminat." },
  { naslov: "Glazura na podnom grijanju", opis: "Ugradnja preko cijevi podnog grijanja, s rubnim trakama i dilatacijama." },
  { naslov: "Terase i balkoni", opis: "Glazura s padom prema odvodu, priprema za hidroizolaciju i keramiku." },
  { naslov: "Izolacija i priprema", opis: "Toplinska i zvučna izolacija, PE folija i rubne trake prije glazure." },
];

const koraci = [
  { naslov: "Upit", opis: "Pošaljite površinu i vrstu prostora, a mi vam javljamo okvirnu cijenu." },
  { naslov: "Izlazak na teren", opis: "Izmjerimo prostor, provjerimo visine i dogovorimo debljinu glazure." },
  { naslov: "Priprema", opis: "Postavljamo izolaciju, foliju i rubne trake te označavamo visinu poda." },
  { naslov: "Strojna ugradnja", opis: "Stroj dolazi na gradilište, glazura se ugrađuje i ravna." },
];

function Home(){
    const radovi = useRadovi(); // iz WordPressa ili lokalni – vidi components/radovi.js

    return (
        <>
        <div className="hero">
        <div className="container">
          <div className="row">
            <div className="col-md-7">
              <p className="nadnaslov">Strojne glazure · estrisi</p>
              <h1>Ravan pod. Čvrsta podloga. <span>Strojno.</span></h1>
              <p>Izvodimo strojne glazure za stanove, kuće, terase i poslovne prostore – od izolacije do zadnjeg poravnanja.</p>
              <Link className="btn-cta" to="/kontakt">Zatražite ponudu</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="usluge">
        <div className="container">
          <NaslovSekcije title="Usluge" />
          <div className="row">
            {
              usluge.map(usluga => {
                return (
                  <div className="col-md-6 col-lg-3" key={usluga.naslov}>
                    <div className="box">
                      <h3>{usluga.naslov}</h3>
                      <p>{usluga.opis}</p>
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>
      </div>

      <div className="koraci">
        <div className="container">
          <NaslovSekcije title="Kako radimo" />
          <div className="row">
            {
              koraci.map((korak, index) => {
                return (
                  <div className="col-md-6 col-lg-3" key={korak.naslov}>
                    <div className="box">
                      <span className="broj">0{index + 1}</span>
                      <h3>{korak.naslov}</h3>
                      <p>{korak.opis}</p>
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>
      </div>

      <div className="featured-works">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <NaslovSekcije title="Izvedeni radovi" />
            </div>
            <div className="col-md-6 text-end">
              <Link to="/reference">Cijela galerija</Link>
            </div>
          </div>
          <div className="row">
            {
              radovi.slice(0, 3).map(rad => {
                return (
                  <div className="col-md-4" key={rad.naslov}>
                    <div className="rad">
                      <img src={slikaRada(rad)} srcSet={velicineSlike(rad)} sizes="(max-width: 767px) calc(100vw - 24px), 416px" alt={rad.naslov} width="800" height="600" loading="lazy" />
                      <h3>{rad.naslov}</h3>
                      <p>{rad.opis}</p>
                    </div>
                  </div>
                )
              })
            }
          </div>
        </div>
      </div>

      <div className="poziv">
        <div className="container">
          <h2>Koliko košta glazura za vaš prostor?</h2>
          <p>Pošaljite nam kvadraturu i javit ćemo vam okvirnu cijenu.</p>
          <Link className="btn-cta" to="/kontakt">Zatražite ponudu</Link>
        </div>
      </div>
      </>
    )
}

export default Home;
