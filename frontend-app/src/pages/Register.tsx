import { Link } from "react-router-dom";
import "../../public/assets/css/login-register.css";
import { Input } from "../components/Input/Input";

export default function Register() {
    return (
        <main className="auth-page">
            <div className="wrapper">
                <form action="">
                    <h1>Registreren</h1>
                    <div className="input-box">
                        <Input className="" type="text" placeholder="Naam" required />
                    </div>
                    <div className="input-box">
                        <Input className="" type="text" placeholder="Email" required />
                    </div>
                    <div className="input-box">
                        <Input className="" type="password" placeholder="Wachwoord" required />
                    </div>
                    <div className="input-box">
                        <Input className="" type="password" placeholder="herhaal wachtwoord" required />
                    </div>
                    <button type="submit" className="btn">
                        <Link to="/dashboard" className="btn-link">
                            registreren
                        </Link>
                    </button>
                    <div className="auth-link">
                        <p>
                            Al een account? <Link to="/">inloggen</Link>
                        </p>
                    </div>
                </form>
            </div>
        </main>
    );
}
