// SessionCard.tsx
import { Link } from "react-router-dom";
import "../../../../public/assets/css/sessions.css";
import placeholder from "../../../../public/assets/images/placeholder.png";
import Card, { CardContent, CardImage } from "../../../components/features/card";
import type { Session } from "../../../types/Session";

interface SessionCardProps {
    session: Session;
}

function formatDate(date: string) {
    return new Date(date).toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "long",
    });
}

function formatTime(time: string) {
    return time.slice(0, 5); // "HH:mm:ss" -> "HH:mm"
}

export default function SessionCard({ session }: SessionCardProps) {
    return (
        <Link to={`/session/${session.id}`}>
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
    );
}