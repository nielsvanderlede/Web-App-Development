// ProfielCard.tsx
import { Link, useParams } from "react-router-dom";
import placeholder from "../../assets/images/placeholder.png";
import Card, { CardContent, CardHeader, CardImage } from "../../components/card";
import type { User } from "../../types/User";
import styles from "./profilePage.module.css";
// import type { Wish, WishCondition, WishEdition, WishPriority } from "../../types/Wish";
import * as wishesApi from "../../api/wishes";
import { useFetch } from "../../hooks/useFetch";
import type { Wish } from "../../types/Wish";
interface UserWishesCardProps {
    user: User;
}


export default function UserWishesCard({ user }: UserWishesCardProps) {
    const { id } = useParams();
    const paramId = Number(id);
    const {
        data: wishes,
        loading: loadingWishes,
        error: wishesError,
    } = useFetch(() => wishesApi.getWishesByUserId(paramId), [paramId]);

    if (loadingWishes) {
        return <p>Verlanglijst laden...</p>;
    }

    if (wishesError || !user) {
        return <p>{wishesError ?? "Verlanglijst niet gevonden."}</p>;
    }
    return (
        <Card hoverable={true} className="profile-container">
            <div className={styles.profileCard}>
                <CardHeader>
                    <h3>Wishes</h3>
                </CardHeader>
                <CardContent className={styles.profileContent}>
                    {!wishes || wishes.length === 0 ? (
                        <p>Er zijn geen wishes</p>
                    ) : (
                        wishes.map((wish: Wish) => (
                            <p key={wish.id}>{wish.title}</p>
                        ))
                    )}
                </CardContent>
            </div>
        </Card>
    );
}