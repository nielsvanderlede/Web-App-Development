import { useState } from "react";
import type { ChangeEvent } from "react";
import styles from "./AddGameForm.module.css";

export type AddGameFormValues = Record<string, string>;

export type AddGameFormField = {
    name: string;
    label: string;
    options?: { value: string | number | undefined; label: string }[];
    inputType?: "text" | "date" | "time" | "number";
    placeholder?: string;
    min?: number;
    required?: boolean;
};

type AddGameFormProps = {
    fields: AddGameFormField[];
    children?: React.ReactNode,
    isOpen: boolean,
    onAdd: (values: AddGameFormValues) => void;
    buttonLabel?: string;
    submitLabel?: string;
};

function getInitialValues(fields: AddGameFormField[]) {
    return fields.reduce<AddGameFormValues>((values, field) => {
        values[field.name] = "";
        return values;
    }, {});
}

function AddGameForm({
    fields,
    children,
    isOpen,
    onAdd,
    submitLabel = "Toevoegen",
}: AddGameFormProps) {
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
        <>
            {isOpen && (
                <form className={styles.form} onSubmit={handleSubmit}>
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

                    {children}

                    <button type="submit" className={styles.primaryButton}>
                        {submitLabel}
                    </button>
                </form>
            )}
        </>
    );
}

export default AddGameForm;
