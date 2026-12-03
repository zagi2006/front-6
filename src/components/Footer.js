import { Facebook, Telephone, Envelope, GeoAlt } from 'react-bootstrap-icons';
import { javno } from "../adresa";
import { Link } from 'react-router-dom';

function Footer() {


    return (
        <div className="footer">
            <div className="container">
            <img src={javno("/slike/logo-rf-360.webp")} width="119" height="44" loading="lazy" alt="R&F" className="footer-logo" />
            <p>
                <a href="tel:+385916211235"><Telephone /> +385 91 621 1235</a>
                <a href="mailto:glazurestrojne@gmail.com"><Envelope /> glazurestrojne@gmail.com</a>
                <a href="https://www.google.com/maps/search/?api=1&query=Medvejska+ulica+2,+10040+Zagreb" target="_blank" rel="noreferrer"><GeoAlt /> Medvejska ulica 2, 10040 Zagreb</a>
            </p>
            <p>
                <a href="https://www.facebook.com/profile.php?id=61553794685146&mibextid=wwXIfr&rdid=flXZ17mEGDI3zDaC&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1AB7JPDo2x%2F%3Fmibextid%3DwwXIfr#" target="_blank" rel="noreferrer" aria-label="R&F na Facebooku"><Facebook aria-hidden="true" /></a>
            </p>
            <p>
                <Link to="/privatnost">Pravila privatnosti</Link>
                <Link to="/kolacici">Politika kolačića</Link>
                © 2026 R&F obrt za građevinarstvo
            </p>
            </div>
        </div>
    )
}

export default Footer;
