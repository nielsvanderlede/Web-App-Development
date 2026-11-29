import { Card, CardTitle, CardDescription, CardContent } from "../../components/card";
import Badge from '../../components/Badge'
export type LendingItemProps = {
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
                <Badge
                    text={status === "available" ? "Beschikbaar" : "Uitgeleend"}
                    color={status === "available" ? "success" : "danger"}
                />
                </div>
            </CardContent>
        </Card>
    );
}