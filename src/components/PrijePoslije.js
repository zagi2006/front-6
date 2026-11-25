import { useState } from "react";

function PrijePoslije({ prije, poslije }) {
    const [sirina, setSirina] = useState(50);

    return (
        <div className="prije-poslije">
            <div className="pp-slike">
                <img src={poslije} alt="Poslije" />
                <img src={prije} alt="Prije" style={{ clipPath: "inset(0 " + (100 - sirina) + "% 0 0)" }} />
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
