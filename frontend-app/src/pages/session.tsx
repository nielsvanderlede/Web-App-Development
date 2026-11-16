import { Link, useParams } from "react-router-dom";
import "../../public/assets/css/session.css";
import placeholder from "../../public/assets/images/placeholder.png";
import Card, { CardContent, CardHeader, CardTitle } from "../components/features/card";
import Button from "../components/Button";
import Badge from "../components/Badge";
import { useFetch } from "../hooks/useFetch";
import { toSession } from "../types/Session";
import type { Session, SessionResponse } from "../types/Session";

export type { Session };

const API_URL = import.meta.env.VITE_API_URL;

function formatDate(date: string) {
    return new Date(date).toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function formatTime(time: string) {
    return time.slice(0, 5); // "HH:mm:ss" -> "HH:mm"
}

export default function Session() {
    const { id } = useParams();

    const { data: session, loading, error } = useFetch<SessionResponse, Session>(
        `${API_URL}/api/sessions/${id}`,
        toSession,
    );

    return (
        <>
            <header>
                <Link to="/sessions">
                    <i className="session-icon fa-solid fa-arrow-left-long fa-xl"></i>
                    Terug naar sessies
                </Link>
            </header>

            {loading && <p>Laden...</p>}
            {error && <p>{error}</p>}

            {session && (
                <div className="session-info-container">
                    <div className="session-col-1">
                        <Card className="content-box">
                            <CardContent style={{ padding: 0 }}>
                                <div className="session-info">
                                    <div className="session-img">
                                        <img
                                            src={session.imageUrl || placeholder}
                                            alt={`Afbeelding van ${session.title}`}
                                        />
                                    </div>
                                    <div className="session-info-content" id="session-info">
                                        <table className="session-info-table">
                                            <tbody>
                                                <tr className="session-info-table-row">
                                                    <th>Datum</th>
                                                    <th>Tijd</th>
                                                </tr>
                                                <tr className="session-info-table-row">
                                                    <td>{formatDate(session.date)}</td>
                                                    <td>{formatTime(session.time)}</td>
                                                </tr>

                                                <tr className="session-info-table-row" id="table-row">
                                                    <th>Locatie</th>
                                                    <th>Organisator</th>
                                                </tr>
                                                <tr className="session-info-table-row">
                                                    <td>{session.location}, {session.room}</td>
                                                    <td>{session.organisator}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="content-box">
                            <CardHeader>
                                <CardTitle as="h3">
                                    Deelnemers ({session.participants.length}/{session.maxPlayers})
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="participants">
                                    {session.participants.map((name) => (
                                        <p className="participant" key={name}>
                                            <i className="session-icon fa-solid fa-circle-user fa-xl"></i>
                                            {name === session.organisator ? (
                                                <span className="participant-info">
                                                    <span>{name}</span>
                                                    <Badge text="Organisator" color="warning" />
                                                </span>
                                            ) : (
                                                <> {name}</>
                                            )}
                                        </p>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="session-col-2">
                        <Card className="content-box">
                            <CardHeader>
                                <CardTitle as="h3">Schrijf je in!</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Button text="Inschrijven" size="lg" />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}
        </>
    );
}