import type { UpcomingSession } from "../../types/Dashboard";
import styles from "./Dashboard.module.css";

type SessionItemProps = {
    session: UpcomingSession;
};

function SessionItem({ session }: SessionItemProps) {
    return (
        <div className={styles.item}>
            <img className={styles.itemImage} src={session.imageUrl} alt={session.gameTitle} />

            <div className={styles.itemInfo}>
                <h5>{session.gameTitle}</h5>
                <p>{session.location}</p>
            </div>

            <p className={styles.participantCount}>
                {/* {session.participants}/{session.maxParticipants} */}
            </p>
        </div>
    );
}

export default SessionItem;
