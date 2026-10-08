import { Card, CardTitle, CardDescription, CardContent } from "../card";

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
        <Card direction="row" hoverable={true} className="lending-item" key={id}>
            <CardContent style={{ padding: 0, width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <div className="lending-item-main">
                    <img src={image} alt={name} className="lending-item-image" />
                    <div className="lending-item-info">
                        <CardTitle className="lending-item-title">{name}</CardTitle>
                        <CardDescription className="lending-item-meta">
                            Eigenaar: {owner} &middot; Staat: {condition}
                        </CardDescription>
                    </div>
                </div>
                <div className="lending-item-status">
                    <span className={`lending-badge ${status === "available" ? "badge-available" : "badge-loaned"}`}>
                        {status === "available" ? "Beschikbaar" : "Uitgeleend"}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}