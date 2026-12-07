import { useState } from "react";
import styles from "./SessionDetail.module.css";
import Card, { CardContent, CardHeader, CardTitle } from "../../components/card";
import Button from "../../components/Button";
import type { Session } from "../../types/Session";
import type { SignUp } from "../../types/SignUp";
import { useAuth } from "../../auth/useAuth";
import * as sessionsApi from "../../api/sessions";
import * as signUpsApi from "../../api/signUp";
import { errorMessage } from "../../api/http";
import { useNavigate } from "react-router-dom";

interface SessionActionsProps {
    session: Session;
    signUps: SignUp[];
    onSignedUp: (signUp: SignUp) => void;
    onCancelledSignUp: (signUpId: number) => void;
}

export default function SessionActions({
    session,
    signUps,
    onSignedUp,
    onCancelledSignUp,
}: SessionActionsProps) {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const startsAt = new Date(`${session.date}T${session.time}`);
    const isExpired = startsAt < new Date();

    const mySignUp = signUps.find((s) => s.memberId === user?.id) ?? null;
    const isRegistered = mySignUp !== null;
    const isOrganisor = user?.name === session.organizer;

    const confirmedCount = signUps.filter((s) => s.status === "Confirmed").length;
    const isFull = confirmedCount >= session.maxPlayers;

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

    async function handleSignUp() {
        setSubmitting(true);
        setError(null);
        try {
            const created = await signUpsApi.create(Number(session.id));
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
            await sessionsApi.update(Number(session.id), { ...session, status: "ARCHIVED" });
            navigate("/sessions");
        } catch (err) {
            setError(errorMessage(err, "Sessie annuleren is niet gelukt"));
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
                            <Button
                                text={submitting ? "Bezig..." : "Sessie annuleren"}
                                size="lg"
                                onClick={cancelSession}
                                disabled={submitting}
                            />
                        ) : isRegistered ? (
                            <Button
                                text={submitting ? "Bezig..." : "Annuleren"}
                                size="lg"
                                onClick={handleCancelSignUp}
                                disabled={submitting}
                            />
                        ) : (
                            <Button
                                text={
                                    submitting
                                        ? "Bezig..."
                                        : isFull
                                            ? "Zet me op wachtlijst"
                                            : "Deelnemen"
                                }
                                size="lg"
                                onClick={handleSignUp}
                                disabled={submitting}
                            />
                        )}
                    </>
                )}
                {error && <p>{error}</p>}
            </CardContent>
        </Card>
    );
}