import { Link } from "react-router-dom";

type WishCardProps = {
    title: string;
    priority: string;
    priorityText: string;
    condition: string;
    edition: string;
    offers: number;
    imageUrl: string;
};

function WishCard({
    title,
    priority,
    priorityText,
    condition,
    edition,
    offers,
    imageUrl,
}: WishCardProps) {
    const offerText = offers === 1 ? "aanbieding" : "aanbiedingen";

    return (
        <article className="wish-card">
            <span className={`priority ${priority}`}>{priorityText}</span>
            <img className="wish-card-image" src={imageUrl} alt={title} />
            <div className="wish-card-details">
                <h3>{title}</h3>
                <p className="wish-note">Een spel op mijn verlanglijst.</p>
                <p className="New">Staat: {condition}</p>
                <span className="Edition">Editie: {edition}</span>
                <footer>
                    <span>{offers} {offerText}</span>
                    <Link to="/trading">Bekijk aanbiedingen</Link>
                </footer>
            </div>
        </article>
    );
}

export default WishCard;
