// ProfielCard.tsx
import Card from "../../components/card";
import type { User } from "../../types/User";
import styles from "./profilePage.module.css";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import type { UpdateUserFormField } from "./UpdateUserForm";
import UpdateUserForm from "./UpdateUserForm";

interface UserInfoCardProps {
    user: User;
}

export default function UserInfoCard({ user }: UserInfoCardProps) {

        const userFields: UpdateUserFormField[] = [
        {
            name: "name",
            label: "Naam",
            inputType: "text",
            value: user.name,
            required: false
        },
        {
            name: "email",
            label: "Email",
            inputType: "text",
            value: user.email,
            required: false
        },
        {
            name: "password",
            label: "Wachtwoord",
            inputType: "password",
            required: false

        },
        {
            name: "repeat_password",
            label: "Herhaal wachtwoord",
            inputType: "password",
            required: false
        },
    ];

    return (
        <Card hoverable={true}>
            <div className={styles.profileCard}>
                <AddingForms heading="Persoonsgegevens">
                    <UpdateUserForm fields={userFields} onUpdate={() => undefined} />
                </AddingForms>
            </div>
        </Card>
    );
}