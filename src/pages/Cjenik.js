import { useState } from "react";
import { Link } from "react-router-dom";

// CIJENE (od klijenta, studeni 2026.)
const cijenaDo6cm = 14;   // € po m², glazura 4–6 cm
const cijenaPoCm = 1;     // € po m² za svaki cm preko 6 cm

const tablica = [
  { usluga: "Strojna glazura 4–6 cm", cijena: "14 €/m²" },
  { usluga: "Svaki centimetar preko 6 cm", cijena: "+ 1 €/m²" },
];

function Cjenik(){
    const [m2, setM2] = useState(50);
    const [debljina, setDebljina] = useState(5);

    // 14 € do 6 cm, svaki cm preko 6 cm + 1 €
    let poM2 = cijenaDo6cm;
    if (debljina > 6) poM2 = poM2 + (debljina - 6) * cijenaPoCm;

    const ukupno = m2 * poM2;

    // Tekst koji se šalje na Kontakt stranicu
    const opis = "Površina: " + m2 + " m²\n"
        + "Debljina glazure: " + debljina + " cm\n"
        + "Okvirni izračun: " + ukupno.toFixed(2) + " €\n\n";

    return (
      <>
      <div className="naslov-stranice">
        <div className="container">
          <p className="nadnaslov">Okvirne cijene i izračun</p>
          <h1>Cjenik</h1>
        </div>
      </div>

      <div className="container stranica">
        <div className="row">
          <div className="col-md-6">
            <table className="table">
              <thead>
                <tr><th>Usluga</th><th className="text-end">Cijena</th></tr>
              </thead>
              <tbody>
                {
                  tablica.map(red => {
                    return <tr key={red.usluga}><td>{red.usluga}</td><td className="text-end">{red.cijena}</td></tr>
                  })
                }
              </tbody>
            </table>
            <p>Cijene su okvirne. Konačna cijena ovisi o prilazu i pristupu gradilištu, katu na kojem se radi, lokaciji i debljini glazure. Točnu cijenu dajemo nakon izlaska na teren.</p>
          </div>

          <div className="col-md-6">
            <div className="box">
              <h2>Izračunajte okvirnu cijenu</h2>

              <label className="form-label">Površina (m²)</label>
              <input type="number" className="form-control mb-3" value={m2} onChange={(event) => setM2(event.target.value)} />

              <label className="form-label">Debljina glazure: {debljina} cm</label>
              <input type="range" className="form-range mb-3" min="4" max="12" value={debljina} onChange={(event) => setDebljina(event.target.value)} />

              <p>Cijena po m²: <strong>{poM2.toFixed(2)} €</strong></p>
              <p className="ukupno">Okvirno ukupno: <strong>{ukupno.toFixed(2)} €</strong></p>

              <Link className="btn-cta" to="/kontakt" state={{ opis }}>Pošalji upit s ovim izračunom</Link>
            </div>
          </div>
        </div>
      </div>
      </>
    )
}

export default Cjenik;
