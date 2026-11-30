// ProfielCard.tsx
import { Link } from "react-router-dom";
import placeholder from "../../assets/images/placeholder.png";
import Card, { CardContent, CardImage } from "../../components/card";
import type { User } from "../../types/User";
import styles from "./profilePage.module.css";

interface ProfileCardProps {
    user: User;
}

export default function ProfileCard({ user }: ProfileCardProps) {
    return (
        <Card hoverable={true} className="profile-container">
            <div className={styles.profileCard}>
            <CardImage
                height="150px"
                aspectRatio="1 / 1"
                src={placeholder}
                alt={`Afbeelding van ${user.name}`}
                className={styles.roundContainer}
                imageClassName={styles.profilePicture}
            />
                <CardContent className={styles.profileContent}>

                    <h3>{user.name}</h3>
                    <h3>{user.email}</h3>
                    <h3>Lid #{user.id}</h3>

                </CardContent>
            </div>
        </Card>
    );
}