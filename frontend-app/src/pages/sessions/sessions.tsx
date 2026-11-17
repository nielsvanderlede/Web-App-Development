import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormField } from "../../components/AddGameForm";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import { useFetch } from "../../hooks/useFetch";
import { toSession } from "../../types/Session";
import type { Session, SessionResponse } from "../../types/Session";
import SessionCard from "./components/SessionCard";
import styles from "../../components/AddGameForm.module.css";
import { useState } from "react";

const sessionFields: AddGameFormField[] = [
    { name: "title", label: "Titel", inputType: "text", placeholder: "Naam van de sessie" },
    { name: "date", label: "Datum", inputType: "date" },
    { name: "time", label: "Tijd", inputType: "time" },
    { name: "location", label: "Plaats", inputType: "text", placeholder: "Naam club + zaal" },
    { name: "capacity", label: "Capaciteit", inputType: "number", min: 1, placeholder: "Max aantal spelers" },
];

const API_URL = import.meta.env.VITE_API_URL;

function Sessions() {
    const [addSessionIsOpen, setAddSessionIsOpen] = useState(false);

    const {
        data: sessions,
        loading,
        error,
        setData: setSessions,
    } = useFetch<SessionResponse[], Session[]>(
        `${API_URL}/api/sessions/`,
        (raw) => raw.map(toSession),
    );

    return (
        <>
            <AddingForms heading="Spelsessies">
                <button
                    className={styles.primaryButton}
                    type="button"
                    onClick={() => setAddSessionIsOpen(!addSessionIsOpen) }
                >
                Voeg spel toe
                </button>
                <AddGameForm
                    fields={sessionFields}
                    isOpen={addSessionIsOpen}
                    buttonLabel="Sessie organiseren"
                    submitLabel="Sessie maken"
                    onAdd={() => undefined}
                />
            </AddingForms>

            {loading && <p className="subtitle">Laden...</p>}
            {error && <p className="subtitle">{error}</p>}

            {sessions && (
                <>
                    <p className="subtitle">{sessions.length} sessies gepland</p>

                    <div className="sessions">
                    {sessions.map((session) => (
                            <SessionCard key={session.id} session={session} />
                        ))}
                    </div>
                </>
            )}
        </>
    );
}

export default Sessions;