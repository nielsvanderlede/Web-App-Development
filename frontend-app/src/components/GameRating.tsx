import styles from "./GameRating.module.css";

const MAX_RATING = 5;

interface GameRatingProps {
    // Gemiddelde van de collectie-records, bijvoorbeeld 4.33; null = nog geen beoordelingen.
    average: number | null;
}

// Op halve sterren afgerond; het getal ernaast toont het gemiddelde op één decimaal.
function starIcon(average: number, position: number): string {
    const rounded = Math.round(average * 2) / 2;
    if (rounded >= position) return "fa-solid fa-star";
    if (rounded >= position - 0.5) return "fa-solid fa-star-half-stroke";
    return "fa-regular fa-star";
}

export default function GameRating({ average }: GameRatingProps) {
    if (average === null) {
        return <span className={styles.rating}>Nog geen beoordeling</span>;
    }

    const label = average.toLocaleString("nl-NL", { maximumFractionDigits: 1 });

    return (
        <span className={styles.rating} role="img" aria-label={`Gemiddeld ${label} van ${MAX_RATING} sterren`}>
            {Array.from({ length: MAX_RATING }, (_, index) => (
                <i key={index} className={starIcon(average, index + 1)} aria-hidden="true"></i>
            ))}
            <span className={styles.value}>{label}</span>
        </span>
    );
}
