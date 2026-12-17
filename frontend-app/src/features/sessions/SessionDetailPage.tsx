import { useParams, Link } from "react-router-dom";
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
import AddGameForm, { type AddGameFormField, type AddGameFormValues } from "../../components/AddGameForm";
import { useState } from "react";
import type { UpdateSessionData } from "../../api/sessions";

export default function SessionDetailPage() {
    const { id } = useParams();
    const sessionId = Number(id);
    const [updateSessionIsOpen, setUpdateSessionIsOpen] = useState(false);
    const [updatedSession, setUpdatedSession] = useState<Session | null>(null);

    const {
        data: session,
        loading,
        error,
    } = useFetch<Session>(() => sessionsApi.getById(sessionId), [sessionId]);

    const currentSession = updatedSession ?? session;

    // Lokaal bijgewerkt na in- of uitschrijven, zonder de hele pagina opnieuw te laden.
    const { data: fetchedSignUps, setData: setSignUps } = useFetch<SignUp[]>(
        () => signUpsApi.getBySessionId(sessionId),
        [sessionId]
    );
    const signUps = fetchedSignUps ?? [];
    const { data: members } = useFetch<User[]>(() => usersApi.getAll(), []);

    const organizer = members?.find(m => m.id == currentSession?.hostId);
    function handleSignedUp(created: SignUp) {
        setSignUps((prev) => [...(prev ?? []), created]);
    }
    const hostOptions = (signUps ?? [])
    .filter(s => s.status === "Confirmed")
    .map(signUp => {
        const member = members?.find(m => m.id === signUp.memberId);
        return member
            ? { value: String(member.id), label: member.name }
            : null;
    })

    .filter((o): o is { value: string; label: string } => o !== null);
    const updateSessionFields: AddGameFormField[] = [
    { name: "title", label: "Titel", inputType: "text", placeholder: "Naam van de sessie" },
    { name: "date", label: "Datum", inputType: "date" },
    { name: "time", label: "Tijd", inputType: "time" },
    { name: "location", label: "Plaats", inputType: "text", placeholder: "Naam club" },
    { name: "room", label: "Kamer", inputType: "text", placeholder: "Kamer" },
    { name: "imageUrl", label: "Afbeelding URL (optioneel)", inputType: "text", placeholder: "Bijv. /assets/images/games/catan.jpg", required: false },
    {
        name: "hostId",
        label: "Beheerder",
        options: [
            { value: "", label: "Selecteer deelnemer" },
            ...hostOptions,
        ],
    },
];

    async function handleCancelledSignUp() {
        const updated = await signUpsApi.getBySessionId(sessionId);
        setSignUps(updated);
    }

    async function handleUpdateSession(values: AddGameFormValues) {
        if(!currentSession) return;

        const data: UpdateSessionData = {
            title: values.title,
            date: values.date,
            time: values.time,
            location: values.location,
            room: values.room,
            hostId: Number(values.hostId),
            imageUrl: values.imageUrl ?? "",
            status: currentSession.status
        };

        try {
            const updated = await sessionsApi.update(
                Number(currentSession.id),
                data
            );

            setUpdatedSession(updated);
            setUpdateSessionIsOpen(!open);
        } catch (error) {
            console.error("Sessie aanpassen mislukt:", error);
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
            {updateSessionIsOpen && currentSession && (
                <AddGameForm
                    fields={updateSessionFields}
                    initialValues={{
                        title: currentSession.title,
                        date: currentSession.date,
                        time: currentSession.time.slice(0, 5),
                        location: currentSession.location,
                        room: currentSession.room,
                        imageUrl: currentSession.imageUrl ?? "",
                        hostId: currentSession.hostId
                    }}
                    isOpen={updateSessionIsOpen}
                    buttonLabel="Sessie organiseren"
                    submitLabel="Sessie aanpassen"
                    onAdd={handleUpdateSession}
                />
            )}
            {loading && <p>Laden...</p>}
            {error && <p>{error}</p>}

            {currentSession && (
                <div className={styles["session-info-container"]}>
                    <div className={styles["session-col-1"]}>
                        <SessionInfo session={currentSession} organizer={organizer?.name}/>
                        <SessionParticipants session={currentSession} signUps={signUps} />
                    </div>
                    <div className={styles["session-col-2"]}>
                        <SessionActions
                            session={currentSession}
                            signUps={signUps}
                            onSignedUp={handleSignedUp}
                            onCancelledSignUp={handleCancelledSignUp}
                            onToggleUpdateSession={() => setUpdateSessionIsOpen((open) => !open)}
                        />
                    </div>
                </div>
            )}
        </>
    );
}