import { useState } from "react";
import type { ChangeEvent } from "react";
import styles from "../../components/AddGameForm.module.css";
import { Input } from "../../components/Input/Input";
import type { Shelf } from "../../types/Shelf";

type AddShelfFormProps = {
    isOpen: boolean,
    editingShelf: Shelf | null,
    onAdd: (title: string, imageUrl: string) => Promise<void>,
    onUpdate: (shelf: Shelf, title: string) => Promise<void>,
    onCancel: () => void
};

export function AddShelfForm({
    isOpen,
    editingShelf,
    onAdd,
    onUpdate,
    onCancel
}: AddShelfFormProps) {
    const [value, setValue] = useState(editingShelf?.title ?? "");

    function handleSubmit(event: ChangeEvent) {
        event.preventDefault();

        if (value.trim() === "" || value == null) {
            return;
        }
        if (editingShelf) {
            onUpdate(editingShelf, value);
        }
        else {
            onAdd(value, "");
        }
        setValue("");
    }

    return (
        <>
            {isOpen && (
                <form className={styles.form} onSubmit={handleSubmit}>
                    <Input type="text" placeholder="Naam" required={true} value={value} onChange={(event) => setValue(event.target.value)} />
                    <button type="submit" className={styles.primaryButton} onSubmit={handleSubmit} >
                        {editingShelf ? "Aanpassen" : "Toevoegen"}
                    </button>
                    {editingShelf && (
                        <button type="button" className={styles.primaryButton} onClick={onCancel}>Cancel</button>
                    )}
                </form>
            )}
        </>
    );
}

export default AddShelfForm;
