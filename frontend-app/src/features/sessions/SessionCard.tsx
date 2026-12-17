// SessionCard.tsx
import { Link } from "react-router-dom";
import "./Sessions.css";
import placeholder from "../../assets/images/placeholder.png";
import Card, { CardContent, CardImage } from "../../components/card";
import type { Session } from "../../types/Session";
import * as signUpsApi from "../../api/signUp";
import * as gamesApi from "../../api/games";
import { useFetch } from "../../hooks/useFetch";
import type { SignUp } from "../../types/SignUp";
import type { Game } from "../../types/Game";
import type { BadgeColor } from "../../components/card/CardImage";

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
    const { data: signUps } = useFetch<SignUp[]>(
            () => signUpsApi.getBySessionId(Number(session.id)),
            []
        );
    const { data: games } = useFetch<Game[]>(() => gamesApi.getAll(), []);

    const getGame = (gameId: number | string) =>
    games?.find((g) => String(g.id) === String(gameId));
    const minimumPlayers = signUps?.filter(s => s.status === "Confirmed")
    .map(s => getGame(s.gameId)?.minPlayers ?? 0)
    .reduce((sum, max) => sum + max, 0);
    const maximumPlayers = signUps?.filter(s => s.status === "Confirmed")
    .map(s => getGame(s.gameId)?.maxPlayers ?? 0)
    .reduce((sum, max) => sum + max, 0);

    const signUpCount = session.signUps.length;

    const badge: { text: string; color: BadgeColor } =
        maximumPlayers != null && signUpCount > maximumPlayers
            ? {
                text: `${session.signUps.length - maximumPlayers} speler(s) op wachtlijst`,
                color: "danger"
            }
            : minimumPlayers != null && signUpCount < minimumPlayers
            ? {
                text: `Nog ${minimumPlayers - session.signUps.length} speler(s) nodig`,
                color: "warning"
            }
            : {
                text: "Genoeg spelers",
                color: "success"
            };
    return (
        <Link to={`/session/${session.id}`}>
            <Card hoverable={true} className="session-container">
                <div className="session-row">
                    <CardImage
                        height="150px"
                        src={session.imageUrl || placeholder}
                        alt={`Afbeelding van ${session.title}`}
                        badge={badge.text}
                        badgeColor={badge.color || "success"}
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
                                {session.location}
                            </p>
                        </div>
                        <div className="session-room">
                            <p>
                                <i className="sessions-icon fa-solid fa-door-closed"></i>
                                kamer {session.room}
                            </p>
                        </div>
                        <div className="session-player-size">
                            <p>
                                {minimumPlayers} tot {maximumPlayers} spelers
                            </p>
                            <h4>
                                {session.signUps.length} deelneemers
                            </h4>
                        </div>
                    </CardContent>
                </div>
            </Card>
        </Link>
    );
}