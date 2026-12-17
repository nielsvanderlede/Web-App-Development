import styles from "./SessionDetail.module.css";
import Card, { CardContent, CardHeader, CardTitle } from "../../components/card";
import Badge from "../../components/Badge";
import type { Session } from "../../types/Session";
import { useFetch } from "../../hooks/useFetch";
import * as usersApi from "../../api/users";
import * as gamesApi from "../../api/games";
import type { SignUp } from "../../types/SignUp";
import type { User } from "../../types/User";
import type { Game } from "../../types/Game";

interface SessionParticipantsProps {
    session: Session;
    signUps: SignUp[];
}

export default function SessionParticipants({ session, signUps }: SessionParticipantsProps) {
    const { data: members } = useFetch<User[]>(() => usersApi.getAll(), []);
    const { data: games } = useFetch<Game[]>(() => gamesApi.getAll(), []);
    const memberNames = new Map<number, string>(
        (members ?? []).map((m) => [m.id, m.name])
    );
    const getName = (memberId: number) => memberNames.get(memberId) ?? "Onbekend";
    const getGame = (gameId: number | string) =>
    games?.find((g) => String(g.id) === String(gameId));
    const capacity = signUps
    .filter(s => s.status === "Confirmed")
    .map(s => getGame(s.gameId)?.maxPlayers ?? 0)
    .reduce((sum, max) => sum + max, 0);
    const confirmed = signUps.filter((s) => s.status === "Confirmed");
    const waiting = signUps
        .filter((s) => s.status === "Waiting")
        .sort((a, b) => new Date(a.signedUpAt).getTime() - new Date(b.signedUpAt).getTime());

        return (
        <Card className={styles["content-box"]}>
            <CardHeader>
                <CardTitle as="h3">
                    Deelnemers ({confirmed.length}/{capacity})
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className={styles["participants"]}>
                {confirmed.map((s) => {
                    const name = getName(s.memberId);
                    const game = getGame(s.gameId);
                    return (
                        <div key={s.id} className={styles["participant-container"]}>
                            <p className={styles["participant"]}>
                                <i className={`${styles["session-icon"]} fa-solid fa-circle-user fa-xl`}></i>

                                <span className={styles["participant-info"]}>
                                    <span>{name}</span>
                                    {s.memberId === session.hostId && (
                                        <Badge text="Organisator" color="warning" />
                                    )}
                                </span>
                            </p>

                            {game && (
                                <p className={styles["participant-game"]}>
                                    Spel: {game.title} (max. {game.maxPlayers} spelers)
                                </p>
                            )}
                        </div>
                    );
                })}
                </div>

               {waiting.length > 0 && (
                <>
                    <h4>Wachtlijst ({waiting.length})</h4>

                    <div className={styles["participants"]}>
                        {waiting.map((s) => {
                            const name = getName(s.memberId);
                            const game = getGame(s.gameId);

                            return (
                                <div key={s.id} className={styles["participant-container"]}>
                                    <p className={styles["participant"]}>
                                        <i className={`${styles["session-icon"]} fa-solid fa-circle-user fa-xl`}></i>

                                        <span className={styles["participant-info"]}>
                                            <span>{name}</span>
                                        </span>
                                    </p>

                                    {game && (
                                        <p className={styles["participant-game"]}>
                                            Spel: {game.title} (max. {game.maxPlayers} spelers)
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </>
            )}
            </CardContent>
        </Card>
    );
}