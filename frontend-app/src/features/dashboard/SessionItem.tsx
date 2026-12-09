import type { Session } from "../../types/Session";
import placeholder from "../../../../images/placeholder.png"
import styles from "./Dashboard.module.css";

type SessionItemProps = {
    session: Session;
};

function SessionItem({ session}: SessionItemProps) {

    return (
        <div className={styles.item}>
            <img className={styles.itemImage} src={session.imageUrl || placeholder} alt={session.title} />

            <div className={styles.itemInfo}>
                <h5>{session.title}</h5>
                <p>{session.location}</p>
            </div>

            <p className={styles.participantCount}>
                {session.signUps.length}/{session.maxPlayers}
            </p>
        </div>
    );
}

export default SessionItem;
