import styles from "./SessionDetail.module.css";
import placeholder from "../../assets/images/placeholder.png";
import Card, { CardContent } from "../../components/card";
import type { Session } from "../../types/Session";

interface SessionInfoProps {
    session: Session;
    organizer: string | undefined;
}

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

export default function SessionInfo({ session, organizer }: SessionInfoProps) {
    return (
        <Card className={styles["content-box"]}>
            <CardContent style={{ padding: 0 }}>
                <div className={styles["session-info"]}>
                    <div className={styles["session-img"]}>
                        <img
                            src={session.imageUrl || placeholder}
                            alt={`Afbeelding van ${session.title}`}
                        />
                    </div>
                    <div className={`${styles["session-info-content"]} ${styles["session-info-margin"]}`}>
                        <table className={styles["session-info-table"]}>
                            <tbody>
                                <tr className={styles["session-info-table-row"]}>
                                    <th>Datum</th>
                                    <th>Tijd</th>
                                </tr>
                                <tr className={styles["session-info-table-row"]}>
                                    <td>{formatDate(session.date)}</td>
                                    <td>{formatTime(session.time)}</td>
                                </tr>
                                <tr className={`${styles["session-info-table-row"]} ${styles["table-row-spaced"]}`}>
                                    <th>Locatie</th>
                                    <th>Organisator</th>
                                </tr>
                                <tr className={styles["session-info-table-row"]}>
                                    <td>{session.location}, {session.room}</td>
                                    <td>{organizer}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}