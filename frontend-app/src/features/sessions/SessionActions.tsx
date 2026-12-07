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
import { useFetch } from "../../hooks/useFetch";
import { useNavigate } from "react-router-dom";

interface SessionRegisterProps {
    session: Session;
    onSignedUp: (signUp: SignUp) => void;
}

export default function SessionActions({ session, onSignedUp }: SessionRegisterProps) {
    const { user } = useAuth();
    const [mySignUp, setMySignUp] = useState<SignUp | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const startsAt = new Date(`${session.date}T${session.time}`);
    const isExpired = startsAt < new Date();
    const navigate = useNavigate();

    const { data: signUps } = useFetch<SignUp[]>(
        () => signUpsApi.getBySessionId(Number(session.id)),
        [session.id]
    );

    const isRegistered = signUps?.find(s => s.memberId === user?.id);
    const isOrganisor = user?.name === session.organizer;
    const isFull = false;
    // const isFull = session.participants.length >= session.maxPlayers;

    const headerText = isExpired
        ? "Sessie verlopen"
        : isRegistered
        ? "Je bent ingeschreven"
        : isFull
            ? "Sessie is vol"
            : "Schrijf je in!";

    async function handleSignUp() {
        setSubmitting(true);
        setError(null);
        try {
            const created = await signUpsApi.create(Number(session.id));
            setMySignUp(created);
            onSignedUp(created);
        } catch (err) {
            setError(errorMessage(err, "Inschrijven is niet gelukt"));
        } finally {
            setSubmitting(false);
        }
    }

    async function cancelSession() {
        setError(null);
        try{
            session.status = "ARCHIVED";
            await sessionsApi.update(Number(session.id), session);
            navigate("/sessions");
        } catch (err) {
            setError(errorMessage(err, "Annuleren is niet gelukt"));
        }
    }

    const canSignUp = user && !isRegistered && !mySignUp;
    console.log(session.signUps)
    return (
        <Card className={styles["content-box"]}>
            <CardHeader>
                <CardTitle as="h3">{headerText}</CardTitle>
            </CardHeader>
            <CardContent>
                {!session.signUps.some(s => s.memberId === user?.id) && (
                    <Button
                        text={submitting ? "Bezig..." : isFull ? "Op wachtlijst" : "Inschrijven"}
                        size="lg"
                        onClick={handleSignUp}
                        disabled={submitting}
                    />
                )}
                {/* {canSignUp && isRegistered ? (
                    <Button
                        text={submitting ? "Bezig..." : isFull ? "Op wachtlijst" : "Inschrijven"}
                        size="lg"
                        onClick={handleSignUp}
                        disabled={submitting}
                    />
                ) : } */}
                {session.organizer == user?.name && (
                    <Button
                        text="Annuleer sessie"
                        size="lg"
                        onClick={cancelSession}
                    />
                )}
                {error && <p>{error}</p>}
            </CardContent>
        </Card>
    );
}