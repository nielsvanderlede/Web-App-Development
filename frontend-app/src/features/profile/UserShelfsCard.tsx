// ProfielCard.tsx
import { useParams } from "react-router-dom";
import Card, { CardContent, CardHeader } from "../../components/card";
import type { User } from "../../types/User";
import styles from "./profilePage.module.css";
import * as shelvesApi from "../../api/shelves";
import { useFetch } from "../../hooks/useFetch";
import type { Shelf } from "../../types/Shelf";
import placeholder from "../../../../images/placeholder.png";
import Button from "../../components/Button";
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
        <Card hoverable={true} className={styles.scrollCard}>
            <div className={styles.profileCard}>
                <CardHeader>
                    <h3>Shelfs</h3>
                </CardHeader>
                <CardContent className={styles.scrollContent}>
                    {!shelves || shelves.length === 0 ? (
                        <p>Er zijn geen planken</p>
                    ) : (
                        shelves.map((shelf: Shelf) => (
                            <div key={shelf.id} className={styles.profileItem}>
                            <img className={styles.profileItemImage} src={shelf.imageUrl || placeholder} alt={shelf.title} />

                            <div className={styles.itemInfo}>
                                <h5>{shelf.title}</h5>
                            </div>
                            <div className="">
                                <Button text="Open" size="sm" navigateTo={`/shelf/${shelf.id}`}/>
                            </div>
                        </div>
                        ))
                    )}
                </CardContent>
            </div>
        </Card>
    );
}