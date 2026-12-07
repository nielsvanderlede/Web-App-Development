import { useParams, Link } from "react-router-dom";
import styles from "./SessionDetail.module.css";
import { useFetch } from "../../hooks/useFetch";
import SessionInfo from "./SessionInfo";
import SessionParticipants from "./SessionParticipants";
import SessionRegister from "./SessionActions";
import { type Session } from "../../types/Session";
import type { SignUp } from "../../types/SignUp";
import { useAuth } from "../../auth/useAuth";
import * as sessionsApi from "../../api/sessions";
import * as signUpsApi from "../../api/signUp";

export default function SessionDetailPage() {
    const { id } = useParams();
    const sessionId = Number(id);
    const { user } = useAuth();

    const {
        data: session,
        setData: setSession,
        loading,
        error
    } = useFetch<Session>(
        async () => {
            const session = await sessionsApi.getById(sessionId);

            const signUps = await signUpsApi.getBySessionId(
                Number(session.id)
            );

            return {
                ...session,
                signUps
            };
        },
        [sessionId]
    );

    function handleSignedUp(signUp: SignUp) {
        if (!session || !user) return;

        if (signUp.status === "Confirmed") {
            setSession({...session});
        }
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
                        <SessionInfo session={session} />
                        <SessionParticipants session={session} />
                    </div>
                    <div className={styles["session-col-2"]}>
                        <SessionRegister session={session} onSignedUp={handleSignedUp} />
                    </div>
                </div>
            )}
        </>
    );
}