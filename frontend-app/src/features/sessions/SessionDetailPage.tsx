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
// import AddGameForm, { type AddGameFormField } from "../../components/AddGameForm";
// Update komt in latere User Story
// const sessionFields: AddGameFormField[] = [
//     { name: "title", label: "Titel", inputType: "text", placeholder: "Naam van de sessie" },
//     { name: "date", label: "Datum", inputType: "date" },
//     { name: "time", label: "Tijd", inputType: "time" },
//     { name: "location", label: "Plaats", inputType: "text", placeholder: "Naam club" },
//     { name: "room", label: "Kamer", inputType: "text", placeholder: "Kamer" },
//     { name: "minPlayers", label: "Min. spelers", inputType: "number", min: 1, placeholder: "min aantal spelers" },
//     { name: "maxPlayers", label: "Max. spelers", inputType: "number", min: 1, placeholder: "Max aantal spelers" },
//     { name: "imageUrl", label: "Afbeelding URL (optioneel)", inputType: "text", placeholder: "Bijv. /assets/images/games/catan.jpg", required: false },];


export default function SessionDetailPage() {
    const { id } = useParams();
    const sessionId = Number(id);
    const [updateSessionIsOpen, setUpdateSessionIsOpen] = useState(false);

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
            {/* {updateSessionIsOpen && session && (
                <AddGameForm
                    fields={sessionFields}
                    initialValues={{
                        title: session.title,
                        date: session.date,
                        time: session.time.slice(0, 5),
                        location: session.location,
                        room: session.room,
                        capacity: session.capacity,
                        imageUrl: session.imageUrl ?? "",
                        hostId: session.hostId
                    }}
                    isOpen={updateSessionIsOpen}
                    buttonLabel="Sessie organiseren"
                    submitLabel="Sessie aanpassen"
                    onAdd={() => undefined}
                />
            )} */}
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
                            onToggleUpdate={() => setUpdateSessionIsOpen((open) => !open)}
                        />
                    </div>
                </div>
            )}
        </>
    );
}