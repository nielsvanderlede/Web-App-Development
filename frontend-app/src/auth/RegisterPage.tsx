import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";
import { Input } from "../components/Input/Input";
import * as usersApi from "../api/users";
import { ApiError } from "../api/http";
import { useAuth } from "./useAuth";
import type { User } from "../types/User";
import {
    PASSWORD_ERROR_MESSAGE,
    PASSWORD_MAX_LENGTH,
    isPasswordValid,
    passwordRules,
} from "./passwordRules";

type Field = "name" | "email" | "password" | "confirmPassword";
type FieldErrors = Partial<Record<Field, string>>;

export default function RegisterPage() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const [submitting, setSubmitting] = useState(false);
    const { login } = useAuth();

    // Wist de foutmelding van een veld zodra de gebruiker het aanpast.
    function clearFieldError(field: Field) {
        setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError(null);
        setFieldErrors({});

        const clientErrors: FieldErrors = {};
        if (!isPasswordValid(password)) {
            clientErrors.password = PASSWORD_ERROR_MESSAGE;
        }
        if (password !== confirmPassword) {
            clientErrors.confirmPassword = "De wachtwoorden komen niet overeen.";
        }
        if (Object.keys(clientErrors).length > 0) {
            setFieldErrors(clientErrors);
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
            // Veldfouten van de server (400/409) bij het juiste veld tonen,
            // anders de algemene melding bovenaan.
            if (err instanceof ApiError && Object.keys(err.fieldErrors).length > 0) {
                setFieldErrors(err.fieldErrors as FieldErrors);
            } else {
                setError(err instanceof Error ? err.message : "Registreren is mislukt.");
            }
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

                    <div className="form-field">
                        <div className="input-box">
                            <Input
                                className=""
                                type="text"
                                placeholder="Naam"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);
                                    clearFieldError("name");
                                }}
                                minLength={2}
                                maxLength={100}
                                autoComplete="name"
                                invalid={!!fieldErrors.name}
                                describedBy={fieldErrors.name ? "name-error" : undefined}
                                required
                            />
                        </div>
                        {fieldErrors.name && (
                            <p id="name-error" role="alert" className="field-error">{fieldErrors.name}</p>
                        )}
                    </div>

                    <div className="form-field">
                        <div className="input-box">
                            <Input
                                className=""
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    clearFieldError("email");
                                }}
                                maxLength={255}
                                autoComplete="email"
                                invalid={!!fieldErrors.email}
                                describedBy={fieldErrors.email ? "email-error" : undefined}
                                required
                            />
                        </div>
                        {fieldErrors.email && (
                            <p id="email-error" role="alert" className="field-error">{fieldErrors.email}</p>
                        )}
                    </div>

                    <div className="form-field">
                        <div className="input-box">
                            <Input
                                className=""
                                type="password"
                                placeholder="Wachtwoord"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    clearFieldError("password");
                                }}
                                maxLength={PASSWORD_MAX_LENGTH}
                                autoComplete="new-password"
                                invalid={!!fieldErrors.password}
                                describedBy={
                                    fieldErrors.password ? "password-rules password-error" : "password-rules"
                                }
                                required
                            />
                        </div>
                        <ul id="password-rules" className="password-rules">
                            {passwordRules.map((rule) => {
                                const met = rule.test(password);
                                return (
                                    <li key={rule.label} className={met ? "met" : undefined}>
                                        <span aria-hidden="true">{met ? "✓" : "•"}</span> {rule.label}
                                        <span className="visually-hidden">{met ? " (voldaan)" : " (nog niet voldaan)"}</span>
                                    </li>
                                );
                            })}
                        </ul>
                        {fieldErrors.password && (
                            <p id="password-error" role="alert" className="field-error">{fieldErrors.password}</p>
                        )}
                    </div>

                    <div className="form-field">
                        <div className="input-box">
                            <Input
                                className=""
                                type="password"
                                placeholder="Herhaal wachtwoord"
                                value={confirmPassword}
                                onChange={(e) => {
                                    setConfirmPassword(e.target.value);
                                    clearFieldError("confirmPassword");
                                }}
                                maxLength={PASSWORD_MAX_LENGTH}
                                autoComplete="new-password"
                                invalid={!!fieldErrors.confirmPassword}
                                describedBy={fieldErrors.confirmPassword ? "confirm-password-error" : undefined}
                                required
                            />
                        </div>
                        {fieldErrors.confirmPassword && (
                            <p id="confirm-password-error" role="alert" className="field-error">
                                {fieldErrors.confirmPassword}
                            </p>
                        )}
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
