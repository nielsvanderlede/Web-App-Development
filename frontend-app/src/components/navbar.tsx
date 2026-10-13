import { NavLink } from "react-router-dom";
import "../../public/assets/css/navbar.css";

export default function Navbar() {
    return (
        <div className="nav-container">
            <nav>
                <header className="nav-header">
                    <h2 className="nav-title">GameShelf</h2>
                    <p className="nav-p">Spelclub Eindhoven</p>
                </header>
                <ul className="nav-ul">
                    <li className="nav-li">
                        <i className="fa-solid fa-border-all"></i>
                        <NavLink className="nav-link" to="/dashboard"> Dashboard</NavLink>
                    </li>
                    <li className="nav-li">
                        <i className="fa-solid fa-book"></i>
                        <NavLink className="nav-link" to="/catalogue"> Catalogus</NavLink>
                    </li>
                    <li className="nav-li">
                        <i className="fa-solid fa-folder-open"></i>
                        <NavLink className="nav-link" to="/collection"> Collectie</NavLink>
                    </li>
                    <li className="nav-li">
                        <i className="fa-solid fa-handshake"></i>
                        <NavLink className="nav-link" to="/lending"> Uitlenen</NavLink>
                    </li>
                    <li className="nav-li">
                        <i className="fa-solid fa-dice"></i>
                        <NavLink className="nav-link" to="/sessions"> Sessies</NavLink>
                    </li>
                    <li className="nav-li">
                        <i className="fa-solid fa-star"></i>
                        <NavLink className="nav-link" to="/wishlist"> Verlanglijst</NavLink>
                    </li>
                    <li className="nav-li">
                        <i className="fa-solid fa-user"></i>
                        <NavLink className="nav-link" to="/profile"> Profiel</NavLink>
                    </li>
                </ul>
                <footer className="nav-footer">
                    <div className="nav-profile">
                        <i className="fa-solid fa-circle-user fa-xl nav-profile-icon"></i>
                        <p className="nav-p">Naam achternaam <br />Lid #001</p>
                    </div>
                </footer>
            </nav>
        </div>
    );
}