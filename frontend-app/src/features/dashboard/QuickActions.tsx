import type { QuickAction } from "../../types/Dashboard";
import Button from "../../components/Button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/card";
import styles from "./Dashboard.module.css";

type QuickActionsProps = {
    actions: QuickAction[];
};

function QuickActions({ actions }: QuickActionsProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle as="h2">Snelle acties</CardTitle>
            </CardHeader>
            <CardContent>
                <div className={styles.actions}>
                    {actions.map((action) => (
                        <Button
                            key={action.navigateTo}
                            text={action.text}
                            navigateTo={action.navigateTo}
                            size="lg"
                        />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

export default QuickActions;
