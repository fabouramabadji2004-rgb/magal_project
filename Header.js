import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">Magal de Touba</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Accueil</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/horaires">Horaires</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/inscription">Inscription</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/notifications">Notifications</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
export default Header;
