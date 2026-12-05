import { useState } from "react";
import type { FormEvent } from "react";
import formStyles from "./updateUserForm.module.css";
import  * as usersApi from "../../api/users"
import { useParams } from "react-router-dom";
import { useFetch } from "../../hooks/useFetch";
import type { UpdateUserData } from "../../api/users";
import Button from "../../components/Button";
import { useAuth } from "../../auth/useAuth";
export type UpdateUserFormValues = Record<string, string>;
type SaveStatus = { type: "success" | "error"; text: string } | null;

export type UpdateUserFormField = {
    name: string;
    label: string;
    value?: string;
    options?: { value: string; label: string }[];
    inputType?: "text" | "date" | "time" | "number" | "password";
    placeholder?: string;
    min?: number;
    required?: boolean;
    disabled?: boolean;
};

type UpdateUserFormProps = {
    fields: UpdateUserFormField[];
    onUpdate: (values: UpdateUserFormValues) => void;
    buttonLabel?: string;
    submitLabel?: string;
};

function getInitialValues(fields: UpdateUserFormField[]): UpdateUserFormValues {
    return fields.reduce<UpdateUserFormValues>((values, field) => {
        values[field.name] = field.value ?? "";
        return values;
    }, {});
}

export default function UpdateUserForm({fields, onUpdate, submitLabel = "Opslaan" } : UpdateUserFormProps) {
    const [values, setValues] = useState(() => getInitialValues(fields));
    const [saveMessage, setSaveMessage] = useState<SaveStatus>(null);
    const [saving, setSaving] = useState(false);
    const { id } = useParams();
    const paramId = Number(id);
    const { updateUser } = useAuth();

    const {
        data: user,
        loading: loadingUser,
        error: userError,
    } = useFetch(() => usersApi.getById(paramId), [paramId]);

    if (loadingUser) {
        return <p>Gebruiker laden...</p>;
    }

    if (userError || !user) {
        return <p>{userError ?? "Gebruiker niet gevonden."}</p>;
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (
            !user ||
            user.id === undefined ||
            fields.some((field) => (field.required ?? true) && values[field.name] === "")
        ) {
            return;
        }

        const updatedUser: UpdateUserData = {
            name: values.name,
            email: values.email,
        };

        if (values.password) {
            updatedUser.password = values.password;
        }

        setSaving(true);
        setSaveMessage(null);

        try {
            await usersApi.updateMe(updatedUser);
            updateUser(updatedUser);
            setSaveMessage({ type: "success", text: "Gebruiker is bijgewerkt." });
            onUpdate(values);
        } catch (error) {
            setSaveMessage({
                type: "error",
                text: error instanceof Error ? error.message : "Bijwerken mislukt.",
            });
        } finally {
            setSaving(false);
        }
    }

    return (
        <>
            {saveMessage && (
                <p
                    role={saveMessage.type === "error" ? "alert" : "status"}
                    style={{ color: saveMessage.type === "error" ? "crimson" : "green" }}
                >
                    {saveMessage.text}
                </p>
            )}
            <form className={formStyles.form} onSubmit={handleSubmit}>
                {fields.map((field) => (
                    <label key={field.name}>
                        {field.label}
                        <input
                            type={field.inputType ?? "text"}
                            value={values[field.name] ?? ""}
                            placeholder={field.placeholder}
                            min={field.min}
                            required={field.required ?? true}
                            onChange={(event) =>
                                setValues({ ...values, [field.name]: event.target.value })
                            }
                        />
                    </label>
                ))}
                <Button text={saving ? "Opslaan..." : submitLabel} disabled={saving} size={"md"}/>
            </form>
        </>
    );


}