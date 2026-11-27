import styles from "../session.module.css";
import Card, { CardContent, CardHeader, CardTitle } from "../../../components/features/card";
import Button from "../../../components/Button";
import type { Session } from "../../../types/Session";
import type { User } from "../../../types/User";

interface SessionRegisterProps {
    session: Session;
}

export default function SessionRegister({ session }: SessionRegisterProps) {
    const user = JSON.parse(localStorage.getItem("user")!) as User;
    const userLabel = `${user.name} (${user.email})`;

    const isRegistered = session.participants.includes(userLabel);
    const isFull = session.participants.length >= session.maxPlayers;

    return (
        <Card className={styles["content-box"]}>
            <CardHeader>
                <CardTitle as="h3">Schrijf je in!</CardTitle>
            </CardHeader>
            <CardContent>
                {!isRegistered && !isFull && (
                    <Button text="Inschrijven" size="lg" />
                )}
            </CardContent>
        </Card>
    );
}