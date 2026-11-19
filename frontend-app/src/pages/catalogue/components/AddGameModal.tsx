import { useState } from "react";
import type { SubmitEvent } from "react";
import type { Game } from "../../game";
import { ApiError } from "../../../api/http";
import Button from "../../../components/Button";
import styles from "./AddGameModal.module.css";

interface AddGameModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAddGame: (game: Game) => Promise<unknown>;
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
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formError, setFormError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    if (!isOpen) return null;

    function toggleCategory(cat: string) {
        setSelectedCategories((prev) =>
            prev.includes(cat)
                ? prev.filter((c) => c !== cat)
                : [...prev, cat]
        );
    }

    // Quick feedback before sending. The backend validates again and has the final say.
    function validate(): Record<string, string> {
        const found: Record<string, string> = {};
        if (!title.trim()) found.title = "Titel is verplicht.";
        if (selectedCategories.length === 0) found.categories = "Kies minimaal één categorie.";
        const maxYear = new Date().getFullYear() + 1;
        if (Number(year) < 1900 || Number(year) > maxYear) {
            found.year = `Jaar moet tussen 1900 en ${maxYear} liggen.`;
        }
        if (minPlayers < 1) found.minPlayers = "Minimaal 1 speler.";
        if (maxPlayers < minPlayers) {
            found.maxPlayers = "Maximum aantal spelers mag niet lager zijn dan het minimum.";
        }
        if (rating < 1 || rating > 5) found.rating = "Beoordeling moet tussen 1 en 5 liggen.";
        return found;
    }

    async function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        setFormError("");

        const found = validate();
        setErrors(found);
        if (Object.keys(found).length > 0) return;

        const newGame: Game = {
            id: String(Date.now()),
            title: title.trim(),
            description: description.trim(),
            categories: selectedCategories,
            publisher: publisher.trim() || "Onbekend",
            year: Number(year) || new Date().getFullYear(),
            minPlayers: Number(minPlayers),
            maxPlayers: Number(maxPlayers),
            playingTime: playingTime || "30-60 min",
            rating: Number(rating),
            imageUrl: imageUrl.trim() || "/assets/images/games/catan.jpg",
        };

        setSubmitting(true);
        try {
            await onAddGame(newGame);
        } catch (err) {
            // Keep the form open so nothing is lost; show what the server said.
            if (err instanceof ApiError && Object.keys(err.fieldErrors).length > 0) {
                setErrors(err.fieldErrors);
            } else {
                setFormError("Er ging iets fout bij het toevoegen van het spel. Probeer het later opnieuw.");
            }
            return;
        } finally {
            setSubmitting(false);
        }

        setErrors({});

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
                            maxLength={100}
                            type="text"
                            required
                            placeholder="Bijv. Codenames"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                        {errors.title && <span className={styles.errorText}>{errors.title}</span>}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="description">Beschrijving</label>
                        <textarea
                            id="description"
                            maxLength={2000}
                            placeholder="Korte samenvatting van het spel..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                        {errors.description && <span className={styles.errorText}>{errors.description}</span>}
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
                        {(errors.categories || selectedCategories.length === 0) && (
                            <span className={styles.errorText}>
                                {errors.categories ?? "Selecteer minimaal één categorie."}
                            </span>
                        )}
                    </div>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label htmlFor="publisher">Uitgever</label>
                            <input
                                id="publisher"
                            maxLength={100}
                                type="text"
                                placeholder="Bijv. 999 Games"
                                value={publisher}
                                onChange={(e) => setPublisher(e.target.value)}
                            />
                        {errors.publisher && <span className={styles.errorText}>{errors.publisher}</span>}
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="year">Jaar</label>
                            <input
                                id="year"
                                min={1900}
                                max={new Date().getFullYear() + 1}
                                type="number"
                                placeholder="Bijv. 2024"
                                value={year}
                                onChange={(e) => setYear(e.target.value)}
                            />
                        {errors.year && <span className={styles.errorText}>{errors.year}</span>}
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
                        {errors.minPlayers && <span className={styles.errorText}>{errors.minPlayers}</span>}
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
                        {errors.maxPlayers && <span className={styles.errorText}>{errors.maxPlayers}</span>}
                        </div>
                    </div>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label htmlFor="playingTime">Speelduur</label>
                            <input
                                id="playingTime"
                            maxLength={50}
                                type="text"
                                placeholder="Bijv. 30-45 min"
                                value={playingTime}
                                onChange={(e) => setPlayingTime(e.target.value)}
                            />
                        {errors.playingTime && <span className={styles.errorText}>{errors.playingTime}</span>}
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
                        {errors.rating && <span className={styles.errorText}>{errors.rating}</span>}
                        </div>

                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="imageUrl">Afbeelding URL</label>
                        <input
                            id="imageUrl"
                            maxLength={500}
                            type="text"
                            placeholder="Optioneel: bijv. /assets/images/games/catan.jpg"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                        />
                        {errors.imageUrl && <span className={styles.errorText}>{errors.imageUrl}</span>}
                    </div>

                    {formError && <span className={styles.errorText}>{formError}</span>}

                    <div className={styles.actions}>
                        <Button type="button" text="Annuleren" size="md" onClick={onClose} />
                        <Button type="submit" text={submitting ? "Bezig..." : "Toevoegen"} size="md" disabled={submitting} />
                    </div>
                </form>
            </div>
        </div>
    );
}
