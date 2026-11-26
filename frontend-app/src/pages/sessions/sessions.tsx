import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormField, AddGameFormValues } from "../../components/AddGameForm";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import { useFetch } from "../../hooks/useFetch";
import type { Session, SessionStatus } from "../../types/Session";
import SessionCard from "./components/SessionCard";
import styles from "../../components/AddGameForm.module.css";
import { useState } from "react";
import * as sessionsApi from "../../api/sessions.ts";
import type { User } from "../../types/User.ts"
import type { CreateSessionData } from "../../api/sessions.ts";


const userRaw = localStorage.getItem("user");
const user = userRaw ? (JSON.parse(userRaw) as User) : null;

const sessionFields: AddGameFormField[] = [
    { name: "title", label: "Titel", inputType: "text", placeholder: "Naam van de sessie" },
    { name: "date", label: "Datum", inputType: "date" },
    { name: "time", label: "Tijd", inputType: "time" },
    { name: "location", label: "Plaats", inputType: "text", placeholder: "Naam club" },
    { name: "room", label: "Kamer", inputType: "text", placeholder: "Kamer" },
    { name: "minPlayers", label: "Min. spelers", inputType: "number", min: 1, placeholder: "min aantal spelers" },
    { name: "maxPlayers", label: "Max. spelers", inputType: "number", min: 1, placeholder: "Max aantal spelers" },
    { name: "imageUrl", label: "Afbeelding URL (optioneel)", inputType: "text", placeholder: "Bijv. /assets/images/games/catan.jpg", required: false },];

function Sessions() {
    const [addSessionIsOpen, setAddSessionIsOpen] = useState(false);
    const {
        data: sessions,
        loading,
        error,
        setData: setSessions,
    } = useFetch<Session[]>(
        sessionsApi.getAll, []);

    const [saveError, setSaveError] = useState<string | null>(null);

    async function addSession(values: AddGameFormValues) {
        if (!user) throw new Error("Gebruiker niet ingelogd");
        const session: CreateSessionData = {
            title: values.title,
            imageUrl: values.imageUrl,
            organisator: `${user.name} (${user.email})`,
            date: values.date,
            time: values.time,
            location: values.location,
            room: values.room,
            participants: [`${user.name} (${user.email})`],
            minPlayers: values.minPlayers,
            maxPlayers: values.maxPlayers,
            status: "ACTIVE"
        };
        try {
            const created = await sessionsApi.create(session)

            setSessions([...(sessions ?? []), created]);
            setSaveError(null);
        } catch (err) {
            setSaveError(
                err instanceof Error ? err.message : "De sessie kon niet opgeslagen worden",
            );
        }
    }

    return (
        <>
            <AddingForms heading="Spelsessies">
                <button
                    className={styles.primaryButton}
                    type="button"
                    onClick={() => setAddSessionIsOpen(!addSessionIsOpen) }
                >Voeg sessie toe</button>
                <AddGameForm
                    fields={sessionFields}
                    isOpen={addSessionIsOpen}
                    buttonLabel="Sessie organiseren"
                    submitLabel="Sessie maken"
                    onAdd={addSession}
                />
            </AddingForms>
            {saveError && <p>{saveError}</p>}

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