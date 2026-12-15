import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./SessionDetail.module.css";
import { useFetch } from "../../hooks/useFetch";
import SessionInfo from "./SessionInfo";
import SessionParticipants from "./SessionParticipants";
import SessionActions from "./SessionActions";
import type { Session } from "../../types/Session";
import type { SignUp } from "../../types/SignUp";
import * as sessionsApi from "../../api/sessions";
import * as signUpsApi from "../../api/signUp";
import * as usersApi from "../../api/users";
import type { User } from "../../types/User";

export default function SessionDetailPage() {
    const { id } = useParams();
    const sessionId = Number(id);

    const {
        data: session,
        loading,
        error,
    } = useFetch<Session>(() => sessionsApi.getById(sessionId), [sessionId]);

    const { data: fetchedSignUps } = useFetch<SignUp[]>(
        () => signUpsApi.getBySessionId(sessionId),
        [sessionId]
    );

    const [signUps, setSignUps] = useState<SignUp[]>([]);
    const { data: members } = useFetch<User[]>(() => usersApi.getAll(), []);

    // Opgehaalde lijst overnemen in lokale state
    useEffect(() => {
        if (fetchedSignUps) setSignUps(fetchedSignUps);
    }, [fetchedSignUps]);
    const organizer = members?.find(m => m.id == session?.hostId)?.name;
    console.log(organizer)
    function handleSignedUp(created: SignUp) {
        setSignUps((prev) => [...prev, created]);
    }

    async function handleCancelledSignUp() {
        const updated = await signUpsApi.getBySessionId(sessionId);
        setSignUps(updated);
    }

    return (
        <>
            <header>
                <Link to="/sessions">
                    <i className="session-icon fa-solid fa-arrow-left-long fa-xl"></i>
                    Terug naar sessies
                </Link>
            </header>

            {loading && <p>Laden...</p>}
            {error && <p>{error}</p>}

            {session && (
                <div className={styles["session-info-container"]}>
                    <div className={styles["session-col-1"]}>
                        <SessionInfo session={session} organizer={organizer}/>
                        <SessionParticipants session={session} signUps={signUps} />
                    </div>
                    <div className={styles["session-col-2"]}>
                        <SessionActions
                            session={session}
                            signUps={signUps}
                            onSignedUp={handleSignedUp}
                            onCancelledSignUp={handleCancelledSignUp}
                        />
                    </div>
                </div>
            )}
        </>
    );
}