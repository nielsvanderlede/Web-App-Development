import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import "./Auth.css";
import { Input } from "../components/Input/Input";
import { useAuth } from "./useAuth";
import { errorMessage } from "../api/http";

export default function LoginPage() {
    const { user, login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);

        try {
            setSubmitting(true);
            await login({ email, password });
        } catch (err) {
            setError(errorMessage(err, "Inloggen is mislukt."));
        } finally {
            setSubmitting(false);
        }
    }

    // Al ingelogd, of zojuist ingelogd: door naar het dashboard.
    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return (
        <main className="auth-page">
            <div className="wrapper">
                <form onSubmit={handleSubmit}>
                    <h1>Log in</h1>

                    {error && <p role="alert" className="error">{error}</p>}

                    <div className="input-box">
                        <Input
                            className=""
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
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
                            required
                        />
                    </div>

                    <button type="submit" className="btn" disabled={submitting}>
                        {submitting ? "Bezig..." : "Inloggen"}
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