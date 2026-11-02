import { useState } from "react";
import type { ChangeEvent } from "react";
import styles from "./AddGameForm.module.css";

export type AddGameFormValues = Record<string, string>;

export type AddGameFormField = {
    name: string;
    label: string;
    options?: { value: string; label: string }[];
    inputType?: "text" | "date" | "time" | "number";
    placeholder?: string;
    min?: number;
};

type AddGameFormProps = {
    heading: string;
    description?: string;
    fields: AddGameFormField[];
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
    heading,
    description,
    fields,
    onAdd,
    buttonLabel = "Spel toevoegen",
    submitLabel = "Toevoegen",
}: AddGameFormProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [values, setValues] = useState(() => getInitialValues(fields));

    function handleSubmit(event: ChangeEvent) {
        event.preventDefault();

        if (fields.some((field) => values[field.name] === "")) {
            return;
        }

        onAdd(values);
        setValues(getInitialValues(fields));
        setIsOpen(false);
    }

    return (
        <>
            <header className={styles.header}>
                <div>
                    <h1>{heading}</h1>
                    {description && <p>{description}</p>}
                </div>
                <button
                    className={styles.primaryButton}
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                >
                    {buttonLabel}
                </button>
            </header>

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
                                    required
                                    onChange={(event) =>
                                        setValues({ ...values, [field.name]: event.target.value })
                                    }
                                />
                            )}
                        </label>
                    ))}

                    <button type="submit" className={styles.primaryButton}>
                        {submitLabel}
                    </button>
                </form>
            )}
        </>
    );
}

export default AddGameForm;
