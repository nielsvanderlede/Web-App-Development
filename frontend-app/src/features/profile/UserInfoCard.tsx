// ProfielCard.tsx
import Card, { CardContent, CardImage } from "../../components/card";
import type { User } from "../../types/User";
import styles from "./profilePage.module.css";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import type { UpdateUserFormField } from "./UpdateUserForm";
import UpdateUserForm from "./UpdateUserForm";

interface UserInfoCardProps {
    user: User;
}

const userFields: UpdateUserFormField[] = [
    {
        name: "name",
        label: "Naam",
        inputType: "text",
    },
    {
        name: "email",
        label: "Email",
        inputType: "text",
    }
];

export default function UserInfoCard({ user }: UserInfoCardProps) {
    return (
        <Card hoverable={true} className="profile-container">
                <AddingForms heading="Persoonsgegevens">
                    <UpdateUserForm fields={userFields} onAdd={() => undefined} />


                </AddingForms>

        </Card>
    );
}