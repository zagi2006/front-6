import { useState } from "react";
import { useLocation } from "react-router-dom";

const MAIL = "glazurestrojne@gmail.com";
const FORM_ID = "215ae5ac90c3ff209a0b727b1192d36c";
const FORM_URL = "https://formsubmit.co/ajax/" + FORM_ID;

function Kontakt(){
    const location = useLocation();

    // Ako je korisnik došao s Cjenika, izračun se upiše u poruku
    let pocetnaPoruka = "";
    if (location.state) pocetnaPoruka = location.state.opis;

    const [ime, setIme] = useState("");
    const [telefon, setTelefon] = useState("");
    const [email, setEmail] = useState("");
    const [poruka, setPoruka] = useState(pocetnaPoruka);

    // "" = ništa, "salje" = šalje se, "poslano" = uspjelo, "greska" = nije uspjelo
    const [status, setStatus] = useState("");

    function posalji(event){
        event.preventDefault();

        // Telefon mora imati barem 6 znamenki (pattern na polju pušta samo brojke, razmake, + / ( ) -)
        if (telefon.replace(/\D/g, "").length < 6) {
            setStatus("telefon");
            return;
        }

        setStatus("salje");

        fetch(FORM_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
                "Ime i prezime": ime,
                "Telefon": telefon,
                "E-mail": email || "(nije upisan)",
                "Poruka": poruka,
                _subject: "Novi upit za glazuru – " + ime,
                _template: "table",
                _replyto: email,
            }),
        })
            .then(res => res.json())
            .then(data => {
                // FormSubmit vraća success: "true" (kao tekst) kad je upit primljen
                if (String(data.success) === "true") {
                    setStatus("poslano");
                    setIme("");
                    setTelefon("");
                    setEmail("");
                    setPoruka("");
                } else if (String(data.message).includes("Activation")) {
                    // Prvi upit ikad — FormSubmit je poslao mail za aktivaciju
                    setStatus("aktivacija");
                } else {
                    console.error(data);
                    setStatus("greska");
                }
            })
            .catch(err => {
                console.error(err);
                setStatus("greska");
            });
    }

    return (
      <>
      <div className="naslov-stranice">
        <div className="container">
          <p className="nadnaslov">Javite nam se</p>
          <h1>Kontaktirajte nas</h1>
          <p>Pošaljite upit za strojnu glazuru ili nas nazovite.</p>
        </div>
      </div>

      <div className="container stranica">

        <div className="row">
          <div className="col-md-4">
            <div className="box">
              <h2>R&F obrt za građevinarstvo</h2>
              <p>Telefon: <a href="tel:+385977112054">+385 97 711 2054</a></p>
              <p>Telefon: <a href="tel:+385916211235">+385 91 621 1235</a></p>
              <p>E-mail: <a href={"mailto:" + MAIL}>{MAIL}</a></p>
              <p>Adresa: <a href="https://www.google.com/maps/search/?api=1&query=Medvejska+ulica+2,+10040+Zagreb" target="_blank" rel="noreferrer">Medvejska ulica 2, 10040 Zagreb</a></p>
              <p>Područje rada: Zagreb i okolica</p>
            </div>
          </div>

          <div className="col-md-8">
            <form className="box" onSubmit={posalji}>
              <label className="form-label">Ime i prezime</label>
              <input type="text" className="form-control mb-3" required value={ime} onChange={(event) => setIme(event.target.value)} />

              <label className="form-label">Telefon</label>
              <input
                type="tel"
                className="form-control mb-3"
                required
                placeholder="npr. 091 123 4567"
                pattern={"\\+?[0-9 \\/\\(\\)\\-]{6,20}"}
                value={telefon}
                onChange={(event) => { setTelefon(event.target.value); event.target.setCustomValidity(""); }}
                onInvalid={(event) => event.target.setCustomValidity("Upišite broj telefona – samo brojke, npr. 091 123 4567")}
              />

              <label className="form-label">E-mail</label>
              <input
                type="email"
                className="form-control mb-3"
                placeholder="npr. ime@gmail.com"
                pattern={"[^@\\s]+@[^@\\s]+\\.[a-zA-Z]{2,}"}
                value={email}
                onChange={(event) => { setEmail(event.target.value); event.target.setCustomValidity(""); }}
                onInvalid={(event) => event.target.setCustomValidity("Upišite ispravnu e-mail adresu, npr. ime@gmail.com")}
              />

              <label className="form-label">Poruka</label>
              <textarea className="form-control mb-3" rows="6" value={poruka} onChange={(event) => setPoruka(event.target.value)}></textarea>

              <button type="submit" className="btn-cta" disabled={status === "salje"}>
                {status === "salje" ? "Šaljem..." : "Pošalji upit"}
              </button>

              {status === "telefon" && (
                <p className="forma-poruka forma-greska">Broj telefona je prekratak – upišite cijeli broj, npr. 091 123 4567.</p>
              )}
              {status === "salje" && (
                <p className="forma-poruka">Slanje može potrajati i do minute, ne zatvarajte stranicu.</p>
              )}
              {status === "aktivacija" && (
                <p className="forma-poruka forma-greska">Forma još nije aktivirana: na {MAIL} je stigao mail „Activate Form” – kliknite link u njemu pa pošaljite upit ponovno.</p>
              )}
              {status === "poslano" && (
                <p className="forma-poruka forma-uspjeh">Hvala! Upit je poslan, javit ćemo vam se uskoro.</p>
              )}
              {status === "greska" && (
                <p className="forma-poruka forma-greska">Upit nije poslan. Pokušajte ponovno ili nas nazovite.</p>
              )}
            </form>
          </div>
        </div>
      </div>
      </>
    )
}

export default Kontakt;
