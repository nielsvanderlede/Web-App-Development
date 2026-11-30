import { useState } from "react";
import type { ChangeEvent } from "react";
import profilepageStyles from "./profilePage.module.css";
import type { AddGameFormValues } from "../../components/AddGameForm";
import formStyles from "./updateUserForm.module.css";
import type { User } from "../../types/User";

export type UpdateUserFormValues = Record<string, string>;

export type UpdateUserFormField = {
    name: string;
    label: string;
    value?: string;
    options?: { value: string; label: string }[];
    inputType?: "text" | "date" | "time" | "number";
    placeholder?: string;
    min?: number;
    required?: boolean;
};

type UpdateUserFormProps = {
    fields: UpdateUserFormField[];
    user: User;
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

export default function UpdateUserForm({fields, user,  onUpdate, submitLabel = "Opslaan" } : UpdateUserFormProps) {
    const [values, setValues] = useState(() => getInitialValues(fields));

    function handleSubmit(event: ChangeEvent) {
        event.preventDefault();

        if (fields.some((field) => (field.required ?? true) && values[field.name] === "")) {
            return;
        }

        onUpdate(values);
    }

    return (
        <form className={formStyles.form} onSubmit={handleSubmit}>
            {fields.map((field) => (
                <label key={field.name}>
                    {field.label}
                    <input
                        type={field.inputType ?? "text"}
                        value={values[field.name]}
                        placeholder={field.placeholder}
                        min={field.min}
                        required={field.required ?? true}
                        onChange={(event) =>
                            setValues({ ...values, [field.name]: event.target.value })
                        }
                    />
                </label>
            ))}

            <button type="submit" className={formStyles.primaryButton}>
                {submitLabel}
            </button>
        </form>
    )
}