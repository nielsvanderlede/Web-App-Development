import { useState } from "react";
import type { ChangeEvent } from "react";

type Game = {
    id: string;
    title: string;
};

type WishlistFormProps = {
    games: Game[];
    onAdd: (gameId: string, priority: string, condition: string, edition: string) => void;
};

function WishlistForm({ games, onAdd }: WishlistFormProps) {
    const [gameId, setGameId] = useState("");
    const [priority, setPriority] = useState("high");
    const [condition, setCondition] = useState("Nieuw");
    const [edition, setEdition] = useState("Nederlands");

    function handleSubmit(event: ChangeEvent) {
        // Prevents reloading
        event.preventDefault();
        if (gameId === "") {
            return;
        }

        // Send to WishlistPage.
        onAdd(gameId, priority, condition, edition);
        setGameId("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Spel
                <select value={gameId} onChange={(event) => setGameId(event.target.value)}>
                    <option value="">Kies een spel uit de catalogus</option>
                    {/* Create one dropdown option for every game. */}
                    {games.map((game) => (
                        <option key={game.id} value={game.id}>
                            {game.title}
                        </option>
                    ))}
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
