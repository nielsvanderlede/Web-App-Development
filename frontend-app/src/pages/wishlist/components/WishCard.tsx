import { Link } from "react-router-dom";
import Card, {
    CardImage,
    CardContent,
    CardTitle,
    CardDescription,
    CardFooter,
} from "../../../components/features/card";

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
    const badgeColor =
        priority === "high" ? "danger" : priority === "normal" ? "warning" : "success";

    return (
        <Card hoverable={true} className="wish-card">
            <CardImage
                src={imageUrl}
                alt={title}
                height="180px"
                badge={priorityText}
                badgeColor={badgeColor}
            />
            <CardContent className="wish-card-details">
                <CardTitle>{title}</CardTitle>
                <CardDescription className="wish-note">Een spel op mijn verlanglijst.</CardDescription>
                <p className="New">Staat: {condition}</p>
                <span className="Edition">Editie: {edition}</span>
            </CardContent>
            <CardFooter>
                <span>{offers} {offerText}</span>
                <Link to="/trading">Bekijk aanbiedingen</Link>
            </CardFooter>
        </Card>
    );
}

export default WishCard;
