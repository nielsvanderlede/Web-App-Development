import { useState } from "react";
import type { ChangeEvent } from "react";
import profilepageStyles from "./profilePage.module.css";
import type { AddGameFormValues } from "../../components/AddGameForm";
import formStyles from "../../components/AddGameForm.module.css";

export type UpdateUserFormValues = Record<string, string>;

export type UpdateUserFormField = {
    name: string;
    label: string;
    options?: { value: string; label: string }[];
    inputType?: "text" | "date" | "time" | "number";
    placeholder?: string;
    min?: number;
    required?: boolean;
};

type UpdateUserFormProps = {
    fields: UpdateUserFormField[];
    onAdd: (values: UpdateUserFormValues) => void;
    buttonLabel?: string;
    submitLabel?: string;
};

function getInitialValues(fields: UpdateUserFormField[]) {
    return fields.reduce<AddGameFormValues>((values, field) => {
        values[field.name] = "";
        return values;
    }, {});
}

export default function UpdateUserForm({fields, onAdd, submitLabel = "Opslaan" } : UpdateUserFormProps) {
    const [values, setValues] = useState(() => getInitialValues(fields));

    function handleSubmit(event: ChangeEvent) {
        event.preventDefault();

        if (fields.some((field) => (field.required ?? true) && values[field.name] === "")) {
            return;
        }

        onAdd(values);
        setValues(getInitialValues(fields));
    }

    return (
        <form className={formStyles.form} onSubmit={handleSubmit}>
            {fields.map((field) => (
                <label key={field.name}>
                    {field.label}
                    {field.options ? (
                        <select
                            value={values[field.name]}
                            onChange={(event) =>
                                setValues({ ...values, [field.name]: event.target.value })
                            }
                        >
                            {field.options.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    ) : (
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
                    )}
                </label>
            ))}

            <button type="submit" className={formStyles.primaryButton}>
                {submitLabel}
            </button>
        </form>
    )
}