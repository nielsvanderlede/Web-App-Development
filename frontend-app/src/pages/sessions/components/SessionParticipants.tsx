import styles from "../session.module.css";
import Card, { CardContent, CardHeader, CardTitle } from "../../../components/features/card";
import Badge from "../../../components/Badge";
import type { Session } from "../../../types/Session";

interface SessionParticipantsProps {
    session: Session;
}

export default function SessionParticipants({ session }: SessionParticipantsProps) {
    return (
        <Card className={styles["content-box"]}>
            <CardHeader>
                <CardTitle as="h3">
                    Deelnemers ({session.participants.length}/{session.maxPlayers})
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className={styles["participants"]}>
                    {session.participants.map((name, index) => (
                        <p className={styles["participant"]} key={`${name}-${index}`}>
                            <i className={`${styles["session-icon"]} fa-solid fa-circle-user fa-xl`}></i>
                            {name === session.organisator ? (
                                <span className={styles["participant-info"]}>
                                    <span>{name}</span>
                                    <Badge text="Organisator" color="warning" />
                                </span>
                            ) : (
                                <span>{name}</span>
                            )}
                        </p>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}