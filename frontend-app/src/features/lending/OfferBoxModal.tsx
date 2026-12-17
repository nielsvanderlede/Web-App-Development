import { useState } from "react";
import type { SubmitEvent } from "react";
import { Link } from "react-router-dom";
import { ApiError } from "../../api/http";
import type { CreateBoxData } from "../../api/boxes";
import * as gamesApi from "../../api/games";
import * as shelvesApi from "../../api/shelves";
import { useFetch } from "../../hooks/useFetch";
import type { BoxCondition } from "../../types/Box";
import { boxConditionLabels } from "../../types/Box";
import type { Game } from "../../types/Game";
import type { Shelf } from "../../types/Shelf";
import Button from "../../components/Button";
// Dezelfde modal-opmaak als "Spel toevoegen" in de catalogus.
import styles from "../catalogue/AddGameModal.module.css";

interface OfferBoxModalProps {
    onClose: () => void;
    onOfferBox: (box: CreateBoxData) => Promise<unknown>;
}

// Een doos aanbieden: een spel uit de catalogus op een van je eigen planken, met de staat.
// De pagina toont deze modal alleen als hij open is, dus spellen en planken worden pas dan geladen.
export default function OfferBoxModal({ onClose, onOfferBox }: OfferBoxModalProps) {
    const { data: games, loading: loadingGames, error: gamesError } = useFetch<Game[]>(gamesApi.getAll, []);
    const { data: shelves, loading: loadingShelves, error: shelvesError } = useFetch<Shelf[]>(shelvesApi.getMine, []);

    const [gameId, setGameId] = useState("");
    const [shelfId, setShelfId] = useState("");
    const [condition, setCondition] = useState("");
    const [note, setNote] = useState("");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formError, setFormError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // Geen controle vooraf: de API valideert en geeft per veld een melding terug.
    async function handleSubmit(e: SubmitEvent) {
        e.preventDefault();
        setFormError("");
        setErrors({});

        setSubmitting(true);
        try {
            await onOfferBox({
                gameId: Number(gameId),
                shelfId: Number(shelfId),
                condition: condition === "" ? null : (condition as BoxCondition),
                note: note.trim(),
            });
        } catch (err) {
            // Formulier blijft open, zodat er niets verloren gaat; toon wat de server zei.
            if (err instanceof ApiError && Object.keys(err.fieldErrors).length > 0) {
                setErrors(err.fieldErrors);
            } else {
                setFormError(err instanceof ApiError ? err.message : "De doos kon niet worden aangeboden. Probeer het later opnieuw.");
            }
            return;
        } finally {
            setSubmitting(false);
        }
        onClose();
    }

    function renderForm() {
        if (loadingGames || loadingShelves) {
            return <p>Spellen en planken laden...</p>;
        }
        if (gamesError || shelvesError || !games || !shelves) {
            return <p className={styles.errorText}>{gamesError ?? shelvesError ?? "Spellen of planken konden niet worden geladen."}</p>;
        }

        return (
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                    <label htmlFor="offer-game">Spel</label>
                    <select id="offer-game" value={gameId} onChange={(e) => setGameId(e.target.value)}>
                        <option value="">Kies een spel</option>
                        {games.map((game) => (
                            <option key={game.id} value={game.id}>{game.title}</option>
                        ))}
                    </select>
                    {errors.gameId && <span className={styles.errorText}>{errors.gameId}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="offer-shelf">Plank</label>
                    <select id="offer-shelf" value={shelfId} onChange={(e) => setShelfId(e.target.value)}>
                        <option value="">Kies een plank</option>
                        {shelves.map((shelf) => (
                            <option key={shelf.id} value={shelf.id}>{shelf.title}</option>
                        ))}
                    </select>
                    {shelves.length === 0 && (
                        <span className={styles.errorText}>
                            Je hebt nog geen plank. Maak er eerst een aan op <Link to="/collection">Collectie</Link>.
                        </span>
                    )}
                    {errors.shelfId && <span className={styles.errorText}>{errors.shelfId}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="offer-condition">Staat</label>
                    <select id="offer-condition" value={condition} onChange={(e) => setCondition(e.target.value)}>
                        <option value="">Kies een staat</option>
                        {Object.entries(boxConditionLabels).map(([value, label]) => (
                            <option key={value} value={value}>{label}</option>
                        ))}
                    </select>
                    {errors.condition && <span className={styles.errorText}>{errors.condition}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="offer-note">Notitie</label>
                    <textarea
                        id="offer-note"
                        maxLength={500}
                        placeholder="Optioneel: bijv. kaarten in sleeves"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                    />
                    {errors.note && <span className={styles.errorText}>{errors.note}</span>}
                </div>

                {formError && <span className={styles.errorText}>{formError}</span>}

                <div className={styles.actions}>
                    <Button type="button" text="Annuleren" size="md" onClick={onClose} />
                    <Button type="submit" text={submitting ? "Bezig..." : "Aanbieden"} size="md" disabled={submitting} />
                </div>
            </form>
        );
    }

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button type="button" className={styles.closeButton} onClick={onClose}>
                    &times;
                </button>
                <h2>Doos aanbieden</h2>
                {renderForm()}
            </div>
        </div>
    );
}
