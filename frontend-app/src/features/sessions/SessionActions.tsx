import { useState } from "react";
import styles from "./SessionDetail.module.css";
import Card, { CardContent, CardHeader, CardTitle } from "../../components/card";
import Button from "../../components/Button";
import type { Session } from "../../types/Session";
import type { SignUp } from "../../types/SignUp";
import { useAuth } from "../../auth/useAuth";
import * as sessionsApi from "../../api/sessions";
import * as signUpsApi from "../../api/signUp";
import * as recordsApi from "../../api/collectionRecords";
import * as gamesApi from "../../api/games";
import { errorMessage } from "../../api/http";
import { useNavigate } from "react-router-dom";
import type { CollectionRecord } from "../../types/CollectionRecord";
import { useFetch } from "../../hooks/useFetch";
import AddGameForm from "../../components/AddGameForm";
import type { Game } from "../../types/Game";
import type { AddGameFormField, AddGameFormValues } from "../../components/AddGameForm";

interface SessionActionsProps {
    session: Session;
    signUps: SignUp[];
    onSignedUp: (signUp: SignUp) => void;
    onCancelledSignUp: (signUpId: number) => void;
    onToggleUpdateSession: () => void;
    onChangeGame: (gameId: number | null) => Promise<void>;

}



export default function SessionActions({
    session,
    signUps,
    onSignedUp,
    onCancelledSignUp,
    onToggleUpdateSession,
    onChangeGame

}: SessionActionsProps) {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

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
    const startsAt = new Date(`${session.date}T${session.time}`);
    const isExpired = startsAt < new Date();

    const mySignUp = signUps.find((s) => s.memberId === user?.id) ?? null;
    const isRegistered = mySignUp !== null;
    const isOrganisor = user?.id === session.hostId;

    const confirmedCount = signUps.filter((s) => s.status === "Confirmed").length;
    const currentRecord = collectionRecords?.find(
        r => r.gameId === Number(mySignUp?.gameId)
    );
    const getGame = (gameId: number | string) =>
        games?.find((g) => String(g.id) === String(gameId));
        const capacity = signUps?.map((s) => getGame(s.gameId)?.maxPlayers ?? 0)
            .reduce((sum, max) => sum + max, 0);
    const isFull = confirmedCount >= capacity;

    const headerText = isExpired
        ? "Sessie verlopen"
        : isOrganisor
            ? "Beheer sessie"
            : isRegistered
                ? mySignUp?.status === "Waiting"
                    ? "Je staat op de wachtlijst"
                    : "Je bent ingeschreven"
                : isFull
                    ? "Sessie is vol"
                    : "Schrijf je in!";


    const collectionRecordsFields: AddGameFormField[] = [
    {
            name: "gameId",
            label: "Spel meenemen",
            options: [
                { value: "", label: "Geen spel" },
                ...(collectionRecords ?? []).filter(r => r.gameId !== Number(mySignUp?.gameId)).map((record) => ({ value: String(record.id), label: String(games?.find(g => g.id === record.gameId)?.title) })),
            ],
            required:false
        },
    ];
    const updateRecordsFields: AddGameFormField[] = [
        {
            name: "gameId",
            label: "Ander spel meenemen",
            options: [
                { value: "", label: "Geen spel" },
                ...(collectionRecords ?? []).map((record) => ({
                    value: String(record.id),
                    label: games?.find(g => g.id === record.gameId)?.title ?? "Onbekend",
                })),
            ],
            required: false,
        },
    ];

async function handleSignUp(values: AddGameFormValues) {
    const record = collectionRecords?.find((r) => String(r.id) === values.gameId);
    const gameId = record?.gameId;

    setSubmitting(true);
    setError(null);
    try {
            const created = await signUpsApi.create(Number(session.id), Number(gameId));
            onSignedUp(created);
        } catch (err) {
            setError(errorMessage(err, "Inschrijven is niet gelukt"));
        } finally {
            setSubmitting(false);
        }
    }

    async function handleCancelSignUp() {
        if (!mySignUp) return;
        setSubmitting(true);
        setError(null);
        try {
            await signUpsApi.remove(Number(session.id), Number(mySignUp.id));
            onCancelledSignUp(Number(mySignUp.id));
        } catch (err) {
            setError(errorMessage(err, "Annuleren is niet gelukt"));
        } finally {
            setSubmitting(false);
        }
    }

    async function cancelSession() {
        setSubmitting(true);
        setError(null);
        try {
        await sessionsApi.update(Number(session.id), {
            title: session.title,
            date: session.date,
            time: session.time,
            location: session.location,
            room: session.room,
            hostId: session.hostId,
            imageUrl: session.imageUrl,
            status: "ARCHIVED"
        });

        navigate("/sessions");
        } catch (err) {
            setError(errorMessage(err, "Sessie annuleren is niet gelukt"));
            setSubmitting(false);
        }
    }

    async function handleChangeGame(values: AddGameFormValues) {
        // de select bevat record.id, dus eerst het record opzoeken
        const record = collectionRecords?.find((r) => String(r.id) === values.gameId);

        setSubmitting(true);
        setError(null);
        try {
            await onChangeGame(record?.gameId ?? null);
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Card className={styles["content-box"]}>
            <CardHeader>
                <CardTitle as="h3">{headerText}</CardTitle>
            </CardHeader>
            <CardContent>
                {!isExpired && (
                    <>
                        {isOrganisor ? (
                            <>
                                <Button
                                    text={submitting ? "Bezig..." : "Sessie annuleren"}
                                    size="lg"
                                    onClick={cancelSession}
                                    disabled={submitting}
                                />
                                <Button
                                    text={submitting ? "Bezig..." : "Sessie aanpassen"}
                                    size="lg"
                                    onClick={onToggleUpdateSession}
                                    disabled={submitting}
                                />
                            </>
                        ) : isRegistered ? (
                            <>
                                <AddGameForm
                                    key={currentRecord?.id ?? "none"}
                                    fields={updateRecordsFields}
                                    submitLabel={submitting ? "Bezig..." : isFull ? "Zet me op wachtlijst" : "Aanpassen"}
                                    isOpen={true}
                                    onAdd={handleChangeGame}
                                    initialValues={{ gameId: currentRecord ? String(currentRecord.id) : "" }}
                                />
                                <Button
                                    text={submitting ? "Bezig..." : "Annuleren"}
                                    size="lg"
                                    onClick={handleCancelSignUp}
                                    disabled={submitting}
                                />
                            </>
                        ) : (
                            <AddGameForm
                                fields={collectionRecordsFields}
                                submitLabel={submitting ? "Bezig..." : isFull ? "Zet me op wachtlijst" : "Deelnemen"}
                                isOpen={true}
                                onAdd={handleSignUp}
                            />
                        )}
                    </>
                )}
                {gamesLoading || recordsLoading && <p>Laden...</p>}
                {error || gamesError || recordsError && <p>{error} {gamesError} {recordsError} </p>}
            </CardContent>
        </Card>
    );
}