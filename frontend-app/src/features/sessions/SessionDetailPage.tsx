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
import * as gamesApi from "../../api/games";
import * as recordsApi from "../../api/collectionRecords";
import type { User } from "../../types/User";
import AddGameForm, { type AddGameFormField, type AddGameFormValues } from "../../components/AddGameForm";
import { useState } from "react";
import type { UpdateSessionData } from "../../api/sessions";
import type { Game } from "../../types/Game";
import type { CollectionRecord } from "../../types/CollectionRecord";
import { useAuth } from "../../auth/useAuth";
import type { UpdateSignUpData } from "../../api/signUp";
import { errorMessage } from "../../api/http";

export default function SessionDetailPage() {
    const { user } = useAuth();
    const { id } = useParams();
    const sessionId = Number(id);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [updateSessionIsOpen, setUpdateSessionIsOpen] = useState(false);
    const [updatedSession, setUpdatedSession] = useState<Session | null>(null);
    const [updatedSignUp, setUpdatedSignUp] = useState<SignUp | null>(null);

    const {
        data: session,
        loading: sessionsLoading,
        error: sessionsError,
    } = useFetch<Session>(() => sessionsApi.getById(sessionId), [sessionId]);

    const {
        data: games,
        loading: gamesLoading,
        error: gamesError,
    } = useFetch<Game[]>(gamesApi.getAll, []);

    const {
        data: collectionRecords,
        loading: recordsLoading,
        error: recordsError,
    } = useFetch<CollectionRecord[]>(recordsApi.getMine,[]);
    const currentSession = updatedSession ?? session;

    // Lokaal bijgewerkt na in- of uitschrijven, zonder de hele pagina opnieuw te laden.
    const { data: fetchedSignUps, setData: setSignUps } = useFetch<SignUp[]>(
        () => signUpsApi.getBySessionId(sessionId),
        [sessionId, updatedSignUp]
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
        const member = members?.find(m => m.id === signUp.memberId && signUp.gameId != null);
        const game = games?.find(g => g.id === signUp.gameId);
        return member
            ? { value: String(member.id),
                label: `${member.name} - ${game?.title} (${game?.minPlayers}-${game?.maxPlayers} spelers) `}
            : null;
    })

    .filter((o): o is { value: string; label: string } => o !== null);

    const updateSessionHostFields: AddGameFormField[] = [
        { name: "title", label: "Titel", inputType: "text", placeholder: "Naam van de sessie" },
        { name: "date", label: "Datum", inputType: "date" },
        { name: "time", label: "Tijd", inputType: "time" },
        { name: "location", label: "Plaats", inputType: "text", placeholder: "Naam club" },
        { name: "room", label: "Kamer", inputType: "text", placeholder: "Kamer" },
        { name: "imageUrl", label: "Afbeelding URL (optioneel)", inputType: "text", placeholder: "Bijv. /assets/images/games/catan.jpg", required: false },
        {
            name: "hostId",
            label: "Beheerder (spel vereist)",
            options: [
                { value: "", label: "Selecteer deelnemer" },
                ...hostOptions,
            ],
        },
        {
            name: "gameId",
            label: "Spel",
            options: [
                { value: "", label: "Selecteer een spel"},
                ...(collectionRecords ?? []).map((record) => {
                    const game = games?.find((g) => g.id === record.gameId);
                    return {
                        value: String(record.gameId),
                        label: game
                            ? `${game.title} (${game.minPlayers}-${game.maxPlayers} spelers)`
                            : "Onbekend spel",
                    };
                }),
            ],
        },
    ];
    const updateSessionMemberFields: AddGameFormField[] = [
        {
            name: "gameId",
            label: "Spel",
            required: false,
            options: [
                { value: "", label: "Geen spel"},
                ...(collectionRecords ?? []).map((record) => {
                    const game = games?.find((g) => g.id === record.gameId);
                    return {
                        value: String(record.gameId),
                        label: game
                            ? `${game.title} (${game.minPlayers}-${game.maxPlayers} spelers)`
                            : "Onbekend spel",
                    };
                }),
            ],
        },
    ]

    async function handleCancelledSignUp() {
        const updated = await signUpsApi.getBySessionId(sessionId);
        setSignUps(updated);
    }

    async function handleUpdate(values: AddGameFormValues) {
        if (!currentSession) return;
        setLoading(true);
        var success = false;
        try {
            success = await handleUpdateSession(values) ?? false;
            const signUp = signUps.find(s => s.memberId === user?.id);
            const newGameId = values.gameId ? Number(values.gameId) : null;
            if (signUp && newGameId !== signUp.gameId) {
                success = await handleUpdateSignUpGame(Number(currentSession.id), { ...signUp, gameId: Number(newGameId) }) ?? false;
            }
            if(success) setUpdateSessionIsOpen(false);
        } finally {
            setLoading(false);
        }
    }


    async function handleUpdateSession(sessionData: AddGameFormValues) {
        if(!currentSession) return;

        if(organizer?.id !== user?.id) return;
        const session: UpdateSessionData = {
            title: sessionData.title,
            date: sessionData.date,
            time: sessionData.time,
            location: sessionData.location,
            room: sessionData.room,
            hostId: Number(sessionData.hostId),
            imageUrl: sessionData.imageUrl ?? "",
            status: currentSession.status
        };

        try {
            const updated = await sessionsApi.update(
                Number(currentSession.id),
                session
            );

            setUpdatedSession(updated);
            return true;
        } catch (error) {
            setError(errorMessage(error, "Sessie aanpassen is mislukt."));
            return false;
        }
    }
    async function handleUpdateSignUpGame(sessionId: number, signUp: SignUp) {
        const data: UpdateSignUpData = {
            gameId: signUp.gameId,
            status: signUp.status
        }
        console.log("sper");
        try {
            const updated = await signUpsApi.update(
                sessionId,
                Number(signUp.id),
                data
            );
            setUpdatedSignUp(updated);
            return true;
        } catch (error) {
            setError("Deelnemer aanpassen mislukt");
            return false;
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
                    fields={user?.id == organizer?.id ? updateSessionHostFields : updateSessionMemberFields}
                    initialValues={{
                        title: currentSession.title,
                        date: currentSession.date,
                        time: currentSession.time.slice(0, 5),
                        location: currentSession.location,
                        room: currentSession.room,
                        imageUrl: currentSession.imageUrl ?? "",
                        hostId: currentSession.hostId,
                        gameId: String(signUps.find(s => s.memberId === user?.id)?.gameId ?? "")
                    }}
                    isOpen={updateSessionIsOpen}
                    buttonLabel="Sessie organiseren"
                    submitLabel="Sessie aanpassen"
                    onAdd={handleUpdate}
                />
            )}
            {loading || sessionsLoading || gamesLoading && <p>Laden...</p>}
            {error || sessionsError || gamesError && <p>{error}{sessionsError} {gamesError}</p>}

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