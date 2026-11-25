import { Link, NavLink } from 'react-router-dom';
import { Telephone, GeoAlt } from 'react-bootstrap-icons';

function Header() {


    return (
        <>
        <div className="topbar">
          <div className="container">
            <a href="tel:+385916211235"><Telephone /> +385 91 621 1235</a>
            <span className="d-none d-md-inline"><GeoAlt /> Zagreb i okolica</span>
          </div>
        </div>

        <nav className="navbar navbar-expand-md">
        <div className="container">
          <Link className="navbar-brand" to="/">
            <img src="/logo-rf.webp" alt="R&F strojne glazure" className="logo" />
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link" to="/" end>Početna</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/reference">Galerija</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/cjenik">Cjenik</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/kontakt">Kontakt</NavLink>
              </li>
            </ul>
            <Link className="btn-cta ms-md-3" to="/kontakt">Zatražite ponudu</Link>
          </div>
        </div>
      </nav>
      </>
    )
}

export default Header;
