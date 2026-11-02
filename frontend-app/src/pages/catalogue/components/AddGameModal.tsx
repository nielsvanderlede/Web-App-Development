import { useState } from "react";
import type { SubmitEvent } from "react";
import type { Game } from "../../game";
import Button from "../../../components/Button";
import styles from "./AddGameModal.module.css";

interface AddGameModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddGame: (game: Game) => void;
    categories: readonly string[];
}

export default function AddGameModal({
    isOpen,
    onClose,
    onAddGame,
    categories,
}: AddGameModalProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [selectedCategories, setSelectedCategories] = useState<string[]>([
        categories.find((c) => c !== "Alle") || "Strategie",
    ]);
    const [publisher, setPublisher] = useState("");
    const [year, setYear] = useState(String(new Date().getFullYear()));
    const [minPlayers, setMinPlayers] = useState(2);
    const [maxPlayers, setMaxPlayers] = useState(4);
    const [playingTime, setPlayingTime] = useState("30-60 min");
    const [rating, setRating] = useState(4);
    const [imageUrl, setImageUrl] = useState("");

    if (!isOpen) return null;

    function toggleCategory(cat: string) {
        setSelectedCategories((prev) =>
            prev.includes(cat)
                ? prev.filter((c) => c !== cat)
                : [...prev, cat]
        );
    }

    function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        if (!title.trim() || selectedCategories.length === 0) return;

        const newGame: Game = {
            id: String(Date.now()),
            title: title.trim(),
            description: description.trim(),
            categories: selectedCategories,
            publisher: publisher.trim() || "Onbekend",
            year: year || String(new Date().getFullYear()),
            minPlayers: Number(minPlayers),
            maxPlayers: Number(maxPlayers),
            playingTime: playingTime || "30-60 min",
            rating: Number(rating),
            imageUrl: imageUrl.trim() || "/assets/images/games/catan.jpg",
        };

        onAddGame(newGame);
        setTitle("");
        setDescription("");
        setSelectedCategories([categories.find((c) => c !== "Alle") || "Strategie"]);
        setPublisher("");
        setYear(String(new Date().getFullYear()));
        setImageUrl("");
        onClose();
    }

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button type="button" className={styles.closeButton} onClick={onClose}>
                    &times;
                </button>
                <h2>Spel toevoegen</h2>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label htmlFor="title">Titel *</label>
                        <input
                            id="title"
                            type="text"
                            required
                            placeholder="Bijv. Codenames"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="description">Beschrijving</label>
                        <textarea
                            id="description"
                            placeholder="Korte samenvatting van het spel..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Categorieën * (selecteer één of meerdere)</label>
                        <div className={styles.categoryList}>
                            {categories
                                .filter((c) => c !== "Alle")
                                .map((cat) => {
                                    const isSelected = selectedCategories.includes(cat);
                                    return (
                                        <button
                                            key={cat}
                                            type="button"
                                            className={`${styles.categoryChip} ${isSelected ? styles.categoryChipSelected : ""
                                                }`}
                                            onClick={() => toggleCategory(cat)}
                                        >
                                            {isSelected ? "✓ " : "+ "}
                                            {cat}
                                        </button>
                                    );
                                })}
                        </div>
                        {selectedCategories.length === 0 && (
                            <span className={styles.errorText}>
                                Selecteer minimaal één categorie.
                            </span>
                        )}
                    </div>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label htmlFor="publisher">Uitgever</label>
                            <input
                                id="publisher"
                                type="text"
                                placeholder="Bijv. 999 Games"
                                value={publisher}
                                onChange={(e) => setPublisher(e.target.value)}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="year">Jaar</label>
                            <input
                                id="year"
                                type="number"
                                placeholder="Bijv. 2024"
                                value={year}
                                onChange={(e) => setYear(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label htmlFor="minPlayers">Min. Spelers</label>
                            <input
                                id="minPlayers"
                                type="number"
                                min={1}
                                value={minPlayers}
                                onChange={(e) => setMinPlayers(Number(e.target.value))}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="maxPlayers">Max. Spelers</label>
                            <input
                                id="maxPlayers"
                                type="number"
                                min={1}
                                value={maxPlayers}
                                onChange={(e) => setMaxPlayers(Number(e.target.value))}
                            />
                        </div>
                    </div>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label htmlFor="playingTime">Speelduur</label>
                            <input
                                id="playingTime"
                                type="text"
                                placeholder="Bijv. 30-45 min"
                                value={playingTime}
                                onChange={(e) => setPlayingTime(e.target.value)}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="rating">Beoordeling (1-5)</label>
                            <input
                                id="rating"
                                type="number"
                                min={1}
                                max={5}
                                value={rating}
                                onChange={(e) => setRating(Number(e.target.value))}
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="imageUrl">Afbeelding URL</label>
                        <input
                            id="imageUrl"
                            type="text"
                            placeholder="Optioneel: bijv. /assets/images/games/catan.jpg"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                        />
                    </div>

                    <div className={styles.actions}>
                        <Button type="button" text="Annuleren" size="md" onClick={onClose} />
                        <Button type="submit" text="Toevoegen" size="md" />
                    </div>
                </form>
            </div>
        </div>
    );
}
