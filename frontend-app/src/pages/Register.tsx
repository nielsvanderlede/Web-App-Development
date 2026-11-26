import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../public/assets/css/login-register.css";
import { Input } from "../components/Input/Input";
import * as usersApi from "../api/users";
import { useAuth } from "../auth/AuthContext";
import type { User } from "../types/User";

export default function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const { login } = useAuth();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);

        if (password !== confirmPassword) {
            setError("De wachtwoorden komen niet overeen.");
            return;
        }

        try {
            setSubmitting(true);
            await usersApi.create({ name, email, password });

            const result: User | null = await login({ email, password });

            if (result && result.id) {
                navigate("/dashboard");
            } else {
                // login mislukt
                setError("Inloggen is mislukt.");
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "Registreren is mislukt.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="auth-page">
            <div className="wrapper">
                <form onSubmit={handleSubmit}>
                    <h1>Registreren</h1>

                    {error && <p role="alert" className="error">{error}</p>}

                    <div className="input-box">
                        <Input
                            className=""
                            type="text"
                            placeholder="Naam"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            minLength={2}
                            maxLength={100}
                            required
                        />
                    </div>
                    <div className="input-box">
                        <Input
                            className=""
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            maxLength={255}
                            required
                        />
                    </div>
                    <div className="input-box">
                        <Input
                            className=""
                            type="password"
                            placeholder="Wachtwoord"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={8}
                            maxLength={100}
                            required
                        />
                    </div>
                    <div className="input-box">
                        <Input
                            className=""
                            type="password"
                            placeholder="Herhaal wachtwoord"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn" disabled={submitting}>
                        {submitting ? "Bezig..." : "Registreren"}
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