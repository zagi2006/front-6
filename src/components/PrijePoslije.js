import { useState } from "react";
import { javno } from "../adresa";

// prije / poslije = putanja slike bez nastavka, npr. "/galerija/terasa-prije"
function slika(putanja) {
    putanja = javno(putanja);
    return {
        src: putanja + "-800.webp",
        srcSet: putanja + "-800.webp 800w, " + putanja + "-1600.webp 1600w",
        sizes: "(max-width: 991px) 100vw, 860px",
        width: 1600,
        height: 1200,
    };
}

function PrijePoslije({ prije, poslije }) {
    const [sirina, setSirina] = useState(50);

    return (
        <div className="prije-poslije">
            <div className="pp-slike">
                <img {...slika(poslije)} alt="Poslije" />
                <img {...slika(prije)} alt="Prije" style={{ clipPath: "inset(0 " + (100 - sirina) + "% 0 0)" }} />
                <div className="pp-crta" style={{ left: sirina + "%" }}></div>
                <span className="pp-oznaka pp-lijevo">Prije</span>
                <span className="pp-oznaka pp-desno">Poslije</span>
            </div>

            <input
                type="range"
                className="form-range"
                min="0"
                max="100"
                value={sirina}
                onChange={(event) => setSirina(event.target.value)}
            />
        </div>
    )
}

export default PrijePoslije;
