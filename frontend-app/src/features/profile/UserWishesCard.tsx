// ProfielCard.tsx
import { useParams } from "react-router-dom";
import Card, { CardContent, CardHeader } from "../../components/card";
import type { User } from "../../types/User";
import styles from "./profilePage.module.css";
import * as wishesApi from "../../api/wishes";
import { useFetch } from "../../hooks/useFetch";
import type { Wish } from "../../types/Wish";
import Badge from "../../components/Badge";
import placeholder from "../../../../images/placeholder.png";
import Button from "../../components/Button";
interface UserWishesCardProps {
    user: User;
}

type BadgeColor = React.ComponentProps<typeof Badge>["color"];

const priorityConfig: Record<string, { text: string; color: BadgeColor }> = {
    Low:    { text: "Laag",    color: "success" },
    Normal: { text: "Normaal", color: "warning" },
    High:   { text: "Hoog",    color: "danger" },
};

const conditionLabels: Record<string, string> = {
    New: "Nieuw",
    LikeNew: "Zo goed als nieuw",
    Poor: "Slecht",
    Any: "Geen voorkeur",
};

export default function UserWishesCard({ user }: UserWishesCardProps) {
    const { id } = useParams();
    const paramId = Number(id);
    const {
        data: wishes,
        loading: loadingWishes,
        error: wishesError,
    } = useFetch(() => wishesApi.getMine(), [paramId]);

    if (loadingWishes) {
        return <p>Verlanglijst laden...</p>;
    }

    if (wishesError || !user) {
        return <p>{wishesError ?? "Verlanglijst niet gevonden."}</p>;
    }
    return (
        <Card hoverable={true} className={styles.scrollCard}>
            <div className={styles.profileCard}>
            <CardHeader>
                <div className={styles.wishCardHeader}>
                    <h3>Verlanglijst</h3>
                    <Button text="Open" size="sm" navigateTo="/trading" />
                </div>

                <div className={styles.wishCardHeader}>
                    <span><h3>Spel</h3></span>
                    <span><h3>Prioriteit</h3></span>
                </div>
            </CardHeader>

                <CardContent className={styles.scrollContent}>
                {!wishes || wishes.length === 0 ? (
                    <p>Er zijn geen wishes</p>
                    ) : (
                        wishes.map((wish: Wish) => (
                            <div key={wish.id} className={styles.profileItem}>
                                <img className={styles.profileItemImage} src={wish.imageUrl || placeholder} alt={wish.title} />

                                <div className={styles.itemInfo}>
                                    <h5>{wish.title}</h5>
                                    <p>{wish.edition}</p>
                                    <p>Status: {conditionLabels[wish.condition.toString()]}</p>
                                </div>

                                {priorityConfig[wish.priority.toString()] &&
                                <Badge
                                text={priorityConfig[wish.priority.toString()].text}
                                color={priorityConfig[wish.priority.toString()].color} />}
                            </div>
                        ))
                    )}
                </CardContent>
            </div>
        </Card>
    );
}