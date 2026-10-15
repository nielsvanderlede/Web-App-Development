import { Link } from "react-router-dom";
import "../../public/assets/css/login-register.css";
import { Input } from "../components/Input/Input";

export default function Login() {
    return (
        <main className="auth-page">
            <div className="wrapper">
                <form action="">
                    <h1>Log in</h1>
                    <div className="input-box">
                        <Input className="" type="text" placeholder="Email" required />
                    </div>
                    <div className="input-box">
                        <Input className="" type="password" placeholder="Wachwoord" required />
                    </div>
                    <button type="submit" className="btn">
                        <Link to="/dashboard" className="btn-link">
                            inloggen
                        </Link>
                    </button>
                    <div className="auth-link">
                        <p>
                            Nog geen account? <Link to="/register">Registreren</Link>
                        </p>
                    </div>
                </form>
            </div>
        </main>
    );
}
