import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormField, AddGameFormValues } from "../../components/AddGameForm";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import { useFetch } from "../../hooks/useFetch";
import type { Session } from "../../types/Session";
import SessionCard from "./SessionCard";
import styles from "../../components/AddGameForm.module.css";
import { useState } from "react";
import * as sessionsApi from "../../api/sessions";
import * as signUpsApi from "../../api/signUp";
import * as recordsApi from "../../api/collectionRecords";
import * as gamesApi from "../../api/games";
import type { CreateSessionData } from "../../api/sessions";
import { errorMessage } from "../../api/http";
import { useAuth } from "../../auth/useAuth";
import Tabs from "../../components/Tabs";
import type { CollectionRecord } from "../../types/CollectionRecord";
import type { Game } from "../../types/Game";


const CATEGORIES = [
    "Actieve sessies",
    "Verlopen sessies",
] as const;

type Category = (typeof CATEGORIES)[number];

function SessionsPage() {
    const { user } = useAuth();
    const [addSessionIsOpen, setAddSessionIsOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category>("Actieve sessies");
    const {
        data: collectionRecords,
        loading: recordsLoading,
        error: recordsError,
    } = useFetch<CollectionRecord[]>(recordsApi.getMine,[]);

    const {
        data: games,
        loading: gamesLoading,
        error: gamesError,
    } = useFetch<Game[]>(gamesApi.getAll,[]);

    const sessionFields: AddGameFormField[] = [
        { name: "title", label: "Titel", inputType: "text", placeholder: "Naam van de sessie" },
        { name: "date", label: "Datum", inputType: "date" },
        { name: "time", label: "Tijd", inputType: "time" },
        { name: "location", label: "Plaats", inputType: "text", placeholder: "Naam club" },
        { name: "room", label: "Kamer", inputType: "text", placeholder: "Kamer" },
        {
            name: "game",
            label: "Spel",
            options: [
                { value: "", label: "Kies een spel" },
                ...(collectionRecords ?? []).map((record) => {
                    const game = games?.find((g) => g.id === record.gameId);
                    return {
                        value: String(record.id),
                        label: game
                            ? `${game.title} (${game.minPlayers}-${game.maxPlayers} spelers)`
                            : "Onbekend spel",
                    };
                }),
            ],
            required: true,
        },
        { name: "imageUrl", label: "Afbeelding URL (optioneel)", inputType: "text", placeholder: "Bijv. /assets/images/games/catan.jpg", required: false },
    ];

    const {
    data: sessions,
        loading,
        error,
        setData: setSessions,
    } = useFetch<Session[]>(
        async () => {
            const sessions = await sessionsApi.getAll();

            return await Promise.all(
                sessions.map(async session => ({
                    ...session,
                    signUps: await signUpsApi.getBySessionId(Number(session.id))
                }))
            );
        },
        []
    );

    const [saveError, setSaveError] = useState<string | null>(null);
    const activeSessions = sessions?.filter(s => s.status === "ACTIVE") ?? [];
    const expiredSessions = sessions?.filter(s => s.status === "INACTIVE") ?? [];

    const visibleSessions =
        selectedCategory === "Actieve sessies" ? activeSessions : expiredSessions;

    async function addSession(values: AddGameFormValues) {
        // Organisator en eerste deelnemer vult de API in met de ingelogde gebruiker.
        const session: CreateSessionData = {
            title: values.title,
            imageUrl: values.imageUrl,
            date: values.date,
            time: values.time,
            location: values.location,
            room: values.room,
            minPlayers: values.minPlayers,
            maxPlayers: values.maxPlayers,
            status: "ACTIVE"
        };
        try {
            const sessionCreated = await sessionsApi.create(session);
            const signUpCreated = await signUpsApi.create(Number(sessionCreated.id));
            setSessions([
                ...(sessions ?? []),
                {
                    ...sessionCreated,
                    signUps: [signUpCreated]
                },
            ]);
            setSaveError(null);
        } catch (err) {
            setSaveError(errorMessage(err, "De sessie kon niet opgeslagen worden"));
        }
    }

    return (
        <>
            <AddingForms heading="Spelsessies">
                <button
                    className={styles.primaryButton}
                    type="button"
                    onClick={() => setAddSessionIsOpen(!addSessionIsOpen) }
                >Voeg sessie toe</button>
                <AddGameForm
                    fields={sessionFields}
                    isOpen={addSessionIsOpen}
                    buttonLabel="Sessie organiseren"
                    submitLabel="Sessie maken"
                    onAdd={addSession}
                />
            </AddingForms>
                <div className={styles.tabsWrapper}>
                <Tabs<Category>
                    tabs={CATEGORIES}
                    activeTab={selectedCategory}
                    onChange={setSelectedCategory}
                />
            </div>
            {saveError && <p>{saveError}</p>}

            {loading && <p className="subtitle">Laden...</p>}
            {error && <p className="subtitle">{error}</p>}

            {sessions && (
                <>
                    <h3 className="subtitle">
                        {visibleSessions.length}{" "}
                        {selectedCategory === "Actieve sessies"
                            ? "sessies gepland"
                            : "verlopen sessies"}
                    </h3>

                    <div className="sessions">
                        {visibleSessions.map((session) => (
                            <SessionCard key={session.id} session={session} />
                        ))}
                    </div>
                </>
            )}
        </>
    );
}

export default SessionsPage;