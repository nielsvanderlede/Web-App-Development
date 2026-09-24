type WishCardProps = {
    title: string;
    priority: string;
    priorityText: string;
    condition: string;
    edition: string;
    offers: number;
};

function WishCard({
    title,
    priority,
    priorityText,
    condition,
    edition,
    offers,
}: WishCardProps) {
    const offerText = offers === 1 ? "aanbieding" : "aanbiedingen";

    return (
        <article className="wish-card">
            <span className={`priority ${priority}`}>{priorityText}</span>
            <h3>{title}</h3>
            <p className="New">{condition}</p>
            <span className="Edition">{edition}</span>
            <p className="wish-note">tekst</p>
            <footer>
                <span>{offers} {offerText}</span>
                <a href="/trading">Bekijk aanbiedingen</a>
            </footer>
        </article>
    );
}

export default WishCard;
