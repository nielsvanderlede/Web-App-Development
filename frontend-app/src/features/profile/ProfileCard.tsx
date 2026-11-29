// ProfielCard.tsx
import { Link } from "react-router-dom";
// import "./Sessions.css";
import placeholder from "../../assets/images/placeholder.png";
import Card, { CardContent, CardImage } from "../../components/card";
import type { User } from "../../types/User";
import styles from "./profileCard.module.css";

interface ProfileCardProps {
    user: User;
}

export default function ProfileCard({ user }: ProfileCardProps) {
    return (
        <div className="profileCard">
            <Card hoverable={true} className="profile-container">
                <div className="profile-row">
                <CardImage
                    height="250px"
                    aspectRatio="1 / 1"
                    src={placeholder}
                    alt={`Afbeelding van ${user.name}`}
                    className={styles.roundContainer}
                    imageClassName={styles.profilePicture}
                />
                    <CardContent className="session-content">

                        <h3>{user.name}</h3>
                        <h3>{user.email}</h3>
                        <h3>Lid #{user.id}</h3>

                    </CardContent>
                </div>
            </Card>
        </div>
    );
}