import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import styles from "./session.module.css";
import { useFetch } from "../../hooks/useFetch";
import { toSession } from "../../types/Session";
import type { Session, SessionResponse } from "../../types/Session";
import SessionInfo from "./components/SessionInfo";
import SessionParticipants from "./components/SessionParticipants";
import SessionRegister from "./components/SessionRegister";

export type { Session };

const API_URL = import.meta.env.VITE_API_URL;

export default function Session() {
    const { id } = useParams();

    const { data: session, loading, error } = useFetch<SessionResponse, Session>(
        `${API_URL}/api/sessions/${id}`,
        toSession,
    );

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
                        <SessionRegister />
                    </div>
                </div>
            )}
        </>
    );
}