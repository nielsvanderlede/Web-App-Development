import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useAuth } from "../auth/useAuth";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    // Alleen op mobiel: het menu klapt uit onder de balk bovenaan.
    const [menuOpen, setMenuOpen] = useState(false);

    function handleLogout() {
        logout(); // wist het token
        navigate("/", { replace: true });
    }

    return (
        <div className="nav-container">
            <nav>
                <header className="nav-header">
                    <div>
                        <h2 className="nav-title">GameShelf</h2>
                        <p className="nav-p">Spelclub Eindhoven</p>
                    </div>
                    <button
                        type="button"
                        className="nav-toggle"
                        aria-expanded={menuOpen}
                        aria-controls="nav-menu"
                        aria-label={menuOpen ? "Menu sluiten" : "Menu openen"}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}></i>
                    </button>
                </header>
                <div id="nav-menu" className={menuOpen ? "nav-menu nav-menu-open" : "nav-menu"}>
                <div className="nav-divider"></div>
                {/* Na het kiezen van een pagina het menu weer dichtklappen. */}
                <ul className="nav-ul" onClick={() => setMenuOpen(false)}>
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
                        <i className="fa-solid fa-right-left"></i>
                        <NavLink className="nav-link" to="/trading"> Ruilen</NavLink>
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
                        {user && (
                        <NavLink className="nav-link" to={`/profile/${user.id}`}> Profiel</NavLink>
                        )}
                    </li>
                </ul>
                <div className="nav-divider"></div>
                <footer className="nav-footer">
                    <div className="nav-profile">
                        <i className="fa-solid fa-circle-user fa-xl nav-profile-icon"></i>
                        {user && (
                        <p className="nav-p">{user.name} <br />Lid #{user.id}</p>
                        )}
                    </div>
                    <button type="button" className="nav-logout" onClick={handleLogout}>
                        <i className="fa-solid fa-right-from-bracket"></i> Uitloggen
                    </button>
                </footer>
                </div>
            </nav>
        </div>
    );
}
