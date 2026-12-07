import styles from "./SessionDetail.module.css";
import Card, { CardContent, CardHeader, CardTitle } from "../../components/card";
import Badge from "../../components/Badge";
import type { Session } from "../../types/Session";
import { useFetch } from "../../hooks/useFetch";
import * as usersApi from "../../api/users";
import type { SignUp } from "../../types/SignUp";
import type { User } from "../../types/User";

interface SessionParticipantsProps {
    session: Session;
    signUps: SignUp[];
}

export default function SessionParticipants({ session, signUps }: SessionParticipantsProps) {
    const { data: members } = useFetch<User[]>(() => usersApi.getAll(), []);

    const memberNames = new Map<number, string>(
        (members ?? []).map((m) => [m.id, m.name])
    );
    const getName = (memberId: number) => memberNames.get(memberId) ?? "Onbekend";

    const confirmed = signUps.filter((s) => s.status === "Confirmed");
    const waiting = signUps
        .filter((s) => s.status === "Waiting")
        .sort((a, b) => new Date(a.signedUpAt).getTime() - new Date(b.signedUpAt).getTime());

        return (
        <Card className={styles["content-box"]}>
            <CardHeader>
                <CardTitle as="h3">
                    Deelnemers ({confirmed.length}/{session.maxPlayers})
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className={styles["participants"]}>
                    {confirmed.map((s) => {
                        const name = getName(s.memberId);
                        return (
                            <p className={styles["participant"]} key={s.id}>
                                <i className={`${styles["session-icon"]} fa-solid fa-circle-user fa-xl`}></i>
                                <span className={styles["participant-info"]}>
                                    <span>{name}</span>
                                    {s.memberId == session.organizerId && (
                                        <Badge text="Organisator" color="warning" />
                                    )}
                                </span>
                            </p>
                        );
                    })}
                </div>

                {waiting.length > 0 && (
                    <>
                        <h4>Wachtlijst ({waiting.length})</h4>
                        {waiting.map((s) => (
                            <p className={styles["participant"]} key={s.id}>
                                {getName(s.memberId)}
                            </p>
                        ))}
                    </>
                )}
            </CardContent>
        </Card>
    );
}