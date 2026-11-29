import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import styles from "./SessionDetail.module.css";
import { useFetch } from "../../hooks/useFetch";
import SessionInfo from "./SessionInfo";
import SessionParticipants from "./SessionParticipants";
import SessionRegister from "./SessionRegister";
import { type Session } from "../../types/Session";
import * as sessionsApi from "../../api/sessions";

export default function SessionDetailPage() {
    const { id } = useParams();

    const { data: session, loading, error } = useFetch<Session>(
        () => sessionsApi.getById(Number(id)), []);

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
                        <SessionRegister session={session}/>
                    </div>
                </div>
            )}
        </>
    );
}