import type { DashboardSummary } from "../../types/Dashboard";
import { Card, CardDescription, CardHeader, CardTitle } from "../../components/card";
import styles from "./Dashboard.module.css";

type SummaryCardProps = {
    item: DashboardSummary;
    value: number | undefined
};

function SummaryCard({ item, value }: SummaryCardProps) {
    return (
        <Card hoverable={true} className={styles.summaryCard}>
            <CardHeader>
                <i className={`${item.icon} fa-xl ${styles.summaryIcon}`} aria-hidden="true"></i>
                <CardTitle>{value}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
            </CardHeader>
        </Card>
    );
}

export default SummaryCard;
