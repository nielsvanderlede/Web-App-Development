import type { Session } from "../../types/Session";
import placeholder from "../../../../images/placeholder.png"
import styles from "./Dashboard.module.css";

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
                {session.signUps.length}/{session.maxPlayers}
            </p>
        </div>
    );
}

export default SessionItem;
