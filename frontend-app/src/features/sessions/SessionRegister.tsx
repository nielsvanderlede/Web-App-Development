import styles from "./SessionDetail.module.css";
import Card, { CardContent, CardHeader, CardTitle } from "../../components/card";
import Button from "../../components/Button";
import type { Session } from "../../types/Session";
import { useAuth } from "../../auth/useAuth";

interface SessionRegisterProps {
    session: Session;
}

export default function SessionRegister({ session }: SessionRegisterProps) {
    const { user } = useAuth();
    const userLabel = user ? `${user.name} (${user.email})` : null;

    const isRegistered = userLabel !== null && session.participants.includes(userLabel);
    const isFull = session.participants.length >= session.maxPlayers;

    return (
        <Card className={styles["content-box"]}>
            <CardHeader>
                <CardTitle as="h3">Schrijf je in!</CardTitle>
            </CardHeader>
            <CardContent>
                {user && !isRegistered && !isFull && (
                    <Button text="Inschrijven" size="lg" />
                )}
            </CardContent>
        </Card>
    );
}