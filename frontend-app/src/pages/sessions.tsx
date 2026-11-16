import { Link } from "react-router-dom";
import "../../public/assets/css/sessions.css";
import "../../public/assets/css/modal.css";
import placeholder from "../../public/assets/images/placeholder.png";
import AddGameForm from "../components/AddGameForm";
import type { AddGameFormField } from "../components/AddGameForm";
import Card, { CardContent, CardImage } from "../components/features/card";
import { useFetch } from "../hooks/useFetch";
import { toSession } from "../types/Session";
import type { Session, SessionResponse } from "../types/Session";

const sessionFields: AddGameFormField[] = [
    { name: "title", label: "Titel", inputType: "text", placeholder: "Naam van de sessie" },
    { name: "date", label: "Datum", inputType: "date" },
    { name: "time", label: "Tijd", inputType: "time" },
    { name: "location", label: "Plaats", inputType: "text", placeholder: "Naam club + zaal" },
    { name: "capacity", label: "Capaciteit", inputType: "number", min: 1, placeholder: "Max aantal spelers" },
];

const API_URL = import.meta.env.VITE_API_URL;

function formatDate(date: string) {
    return new Date(date).toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "long",
    });
}

function formatTime(time: string) {
    return time.slice(0, 5); // "HH:mm:ss" -> "HH:mm"
}

function Sessions() {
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
            <AddGameForm
                heading="Spelsessies"
                fields={sessionFields}
                buttonLabel="Sessie organiseren"
                submitLabel="Sessie maken"
                onAdd={() => undefined} // later: POST + setSessions([...(sessions ?? []), nieuweSessie])
            />

            {loading && <p className="subtitle">Laden...</p>}
            {error && <p className="subtitle">{error}</p>}

            {sessions && (
                <>
                    <p className="subtitle">{sessions.length} sessies gepland</p>

                    <div className="sessions">
                        {sessions.map((session) => (
                            <Link key={session.id} to={`/session/${session.id}`}>
                                <Card hoverable={true} className="session-container">
                                    <div className="session-row">
                                        <CardImage
                                            height="250px"
                                            src={session.imageUrl || placeholder}
                                            alt={`Afbeelding van ${session.title}`}
                                        />
                                        <CardContent className="session-content">
                                            <h3>{session.title}</h3>
                                            <div className="session-date">
                                                <p>
                                                    <i className="sessions-icon fa-solid fa-calendar-days"></i>
                                                    {formatDate(session.date)}
                                                </p>
                                                <p>
                                                    <i className="sessions-icon fa-regular fa-clock"></i>
                                                    {formatTime(session.time)}
                                                </p>
                                            </div>
                                            <div className="session-location">
                                                <p>
                                                    <i className="sessions-icon fa-solid fa-map-pin"></i>
                                                    {session.location}, {session.room}
                                                </p>
                                            </div>
                                            <div className="session-player-size">
                                                <p>
                                                    {session.participants.length}/{session.maxPlayers} spelers
                                                </p>
                                            </div>
                                        </CardContent>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </>
            )}
        </>
    );
}

export default Sessions;