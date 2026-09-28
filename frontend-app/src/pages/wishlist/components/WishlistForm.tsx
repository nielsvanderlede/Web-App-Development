import { useState } from "react";
import type { ChangeEvent } from "react";

type WishlistFormProps = {
    onAdd: (title: string, priority: string, condition: string, edition: string) => void;
};

function WishlistForm({ onAdd }: WishlistFormProps) {
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("high");
    const [condition, setCondition] = useState("Nieuw");
    const [edition, setEdition] = useState("Nederlands");

    function handleSubmit(event: ChangeEvent) {
        event.preventDefault();
        if (title === "") {
            return;
        }

        onAdd(title, priority, condition, edition);
        setTitle("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Spel
                <select value={title} onChange={(event) => setTitle(event.target.value)}>
                    <option value="">Kies een spel uit de catalogus</option>
                    <option value="testspel">testspel</option>
                    <option value="testspel2">testspel2</option>
                </select>
            </label>

            <label>
                Prioriteit
                <select value={priority} onChange={(event) => setPriority(event.target.value)}>
                    <option value="high">Hoge prioriteit</option>
                    <option value="normal">Middelbare prioriteit</option>
                    <option value="low">Lage prioriteit</option>
                </select>
            </label>

            <label>
                Staat
                <select value={condition} onChange={(event) => setCondition(event.target.value)}>
                    <option>Nieuw</option>
                    <option>Zo goed als nieuw</option>
                    <option>In slechte staat</option>
                    <option>Maakt niet uit</option>
                </select>
            </label>

            <label>
                Editie
                <select value={edition} onChange={(event) => setEdition(event.target.value)}>
                    <option>Nederlands</option>
                    <option>Engels</option>
                    <option>Maakt niet uit</option>
                </select>
            </label>

            <button type="submit" className="primary-button">
                Toevoegen
            </button>
        </form>
    );
}

export default WishlistForm;
