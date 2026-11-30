// ProfielCard.tsx
import { useParams } from "react-router-dom";
import Card, { CardContent, CardHeader } from "../../components/card";
import type { User } from "../../types/User";
import styles from "./profilePage.module.css";
import * as shelvesApi from "../../api/shelves";
import { useFetch } from "../../hooks/useFetch";
import type { Shelf } from "../../types/Shelf";

interface UserShelfCardProps {
    user: User;
}

export default function UserShelvesCard({ user }: UserShelfCardProps) {
    const { id } = useParams();
    const paramId = Number(id);
    const {
        data: shelves,
        loading: loadingWishes,
        error: wishesError,
    } = useFetch(() => shelvesApi.getShelvesByUserId(paramId), [paramId]);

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
                    <h3>Shelfs</h3>
                </CardHeader>
                <CardContent className={styles.profileContent}>
                    {!shelves || shelves.length === 0 ? (
                        <p>Er zijn geen planken</p>
                    ) : (
                        shelves.map((shelf: Shelf) => (
                            <p key={shelf.id}>{shelf.title}</p>
                        ))
                    )}
                </CardContent>
            </div>
        </Card>
    );
}