import { useState } from "react";
import type { ChangeEvent } from "react";
import styles from "../AddGameForm.module.css";
import { Input } from "../Input/Input";

type AddShelfFormProps = {
    initialIsOpen: boolean,
    onAdd: (value: string) => void;
    buttonLabel?: string;
    submitLabel?: string;
};

export function AddShelfForm({
    initialIsOpen,
    onAdd,
    submitLabel = "Toevoegen",
}: AddShelfFormProps) {
    const [value, setValue] = useState("");

    function handleSubmit(event: ChangeEvent) {
        event.preventDefault();

        if (value === "") {
            return;
        }

        onAdd(value);
        setValue("");
    }

    if (initialIsOpen) {
        return (
            <>
                <form className={styles.form} onSubmit={handleSubmit}>
                    <Input type="text" placeholder="Naam" required={true} onChange={(event) => setValue(event.target.value)} />
                    <button type="submit" className={styles.primaryButton}>
                        {submitLabel}
                    </button>
                </form>
            </>
        );
    }
}

export default AddShelfForm;
