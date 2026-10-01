export interface LendingItemProps {
    id: string;
    name: string;
    image: string;
    owner: string;
    condition: string;
    status: "available" | "loaned";
}

export default function LendingItem({ id, name, image, owner, condition, status }: LendingItemProps) {
    return (
        <article className="lending-item" key={id}>
            <div className="lending-item-main">
                <img src={image} alt={name} className="lending-item-image" />
                <div className="lending-item-info">
                    <h3 className="lending-item-title">{name}</h3>
                    <p className="lending-item-meta">Eigenaar: {owner} &middot; Staat: {condition}</p>
                </div>
            </div>
            <div className="lending-item-status">
                <span className={`lending-badge ${status === "available" ? "badge-available" : "badge-loaned"}`}>
                    {status === "available" ? "Beschikbaar" : "Uitgeleend"}
                </span>
            </div>
        </article>
    )
}