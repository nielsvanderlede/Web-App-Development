import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useAuth } from "../auth/useAuth";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout(); // wist het token
        navigate("/", { replace: true });
    }

    return (
        <div className="nav-container">
            <nav>
                <header className="nav-header">
                    <h2 className="nav-title">GameShelf</h2>
                    <p className="nav-p">Spelclub Eindhoven</p>
                </header>
                <div className="nav-divider"></div>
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
            </nav>
        </div>
    );
}
