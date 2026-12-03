import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { STRANICE } from "../stranice";

// Kad posjetitelj prijeđe na drugu stranicu, promijeni naslov kartice i opis
function NaslovStranice() {
    const { pathname } = useLocation();

    useEffect(() => {
        const stranica = STRANICE[pathname.replace(/(.)\/$/, "$1")];
        if (!stranica) return;
        document.title = stranica.naslov;
        document.querySelector('meta[name="description"]').setAttribute("content", stranica.opis);
    }, [pathname]);

    return null;
}

export default NaslovStranice;
