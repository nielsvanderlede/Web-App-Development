import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
// import styles from "";
import { useFetch } from "../../hooks/useFetch";
import * as usersApi from "../../api/users";
import ProfileCard from "./ProfileCard";
import type { User } from "../../types/User";

export default function ProfilePage() {
    const { id } = useParams();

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
                <ProfileCard user={user}/>
            )}
        </>
    );
}