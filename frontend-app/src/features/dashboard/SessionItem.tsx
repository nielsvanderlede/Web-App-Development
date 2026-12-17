import type { Session } from "../../types/Session";
import placeholder from "../../../../images/placeholder.png"
import styles from "./Dashboard.module.css";
import * as signUpsApi from "../../api/signUp";
import * as gamesApi from "../../api/games";
import { useFetch } from "../../hooks/useFetch";
import type { SignUp } from "../../types/SignUp";
import type { Game } from "../../types/Game";
type SessionItemProps = {
    session: Session;
};

function formatDate(date: string) {
    return new Date(date).toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "long",
    });
}

function formatTime(time: string) {
    return time.slice(0, 5); // "HH:mm:ss" -> "HH:mm"
}

function SessionItem({ session}: SessionItemProps) {
    const { data: signUps } = useFetch<SignUp[]>(
                () => signUpsApi.getBySessionId(Number(session.id)),
                []
            );
    const { data: games } = useFetch<Game[]>(() => gamesApi.getAll(), []);
    const getGame = (gameId: number | string) =>
    games?.find((g) => String(g.id) === String(gameId));
    const maximumPlayers = signUps?.filter(s => s.status === "Confirmed")
        .map(s => getGame(s.gameId)?.maxPlayers ?? 0)
        .reduce((sum, max) => sum + max, 0);
    return (
        <div className={styles.item}>
            <img className={styles.itemImage} src={session.imageUrl || placeholder} alt={session.title} />

            <div className={styles.itemInfo}>
                <div className={styles.itemInfoText}>
                    <h5>{session.title}</h5>
                    <p>
                        <i className="sessions-icon fa-solid fa-map-pin"></i>
                        {session.location}, {session.room}
                    </p>
                </div>
                <div className={styles.itemInfoText}>
                    <p>
                        <i className="sessions-icon fa-solid fa-calendar-days"></i>
                        {formatDate(session.date)} {formatTime(session.time)}
                    </p>
                </div>
            </div>

            <p className={styles.participantCount}>
                {session.signUps.length}/{maximumPlayers}
            </p>
        </div>
    );
}

export default SessionItem;
