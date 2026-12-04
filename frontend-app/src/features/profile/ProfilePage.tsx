import { useParams } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import * as usersApi from "../../api/users";
import ProfileCard from "./ProfileCard";
import UserInfoCard from "./UserInfoCard";
import type { User } from "../../types/User";
import styles from "./profilePage.module.css";
import UserWishesCard from "./UserWishesCard";
import UserShelvesCard from "./UserShelfsCard";
import { useAuth } from "../../auth/useAuth";

export default function ProfilePage() {
    const { id } = useParams();
    const paramId = Number(id);

    const { user: currentUser } = useAuth();

    const isOwnProfile =
        currentUser !== null &&
        currentUser !== undefined &&
        !Number.isNaN(paramId) &&
        currentUser.id === paramId;
    const { data: user, loading, error } = useFetch<User>(
        () => usersApi.getById(Number(id)), []);

    return (
        <>
            <header>
                <h1>Profiel</h1>
            </header>

            {loading && <p>Laden...</p>}
            {error && <p>{error}</p>}

            {user && (
                //Display the profile
                <div className={styles.profileCards}>
                    <ProfileCard user={user}/>
                    {/* User info only visable for own user */}
                    {isOwnProfile && <UserInfoCard user={user}/>}
                    <UserWishesCard user={user}/>
                    <UserShelvesCard user={user}/>
                </div>
            )}
        </>
    );
}