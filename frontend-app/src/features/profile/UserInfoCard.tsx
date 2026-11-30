// ProfielCard.tsx
import Card, { CardContent, CardImage } from "../../components/card";
import type { User } from "../../types/User";
import styles from "./profilePage.module.css";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import { Input } from "../../components/Input/Input";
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
        },
        {
            name: "email",
            label: "Email",
            inputType: "text",
            value: user.email,
        },
    ];
    
    return (
        <Card hoverable={true} className="profile-container">
                <AddingForms heading="Persoonsgegevens">
                    <UpdateUserForm fields={userFields} user={user} onUpdate={() => undefined} />


                </AddingForms>

        </Card>
    );
}