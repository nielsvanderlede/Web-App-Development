import styles from "../session.module.css";
import Card, { CardContent, CardHeader, CardTitle } from "../../../components/features/card";
import Button from "../../../components/Button";

export default function SessionRegister() {
    return (
        <Card className={styles["content-box"]}>
            <CardHeader>
                <CardTitle as="h3">Schrijf je in!</CardTitle>
            </CardHeader>
            <CardContent>
                <Button text="Inschrijven" size="lg" />
            </CardContent>
        </Card>
    );
}