import { Link } from "react-router-dom";
import { WishPriority, WishCondition, WishEdition, type Wish } from "../../types/Wish";
import Card, {
    CardImage,
    CardContent,
    CardTitle,
    CardDescription,
    CardFooter,
} from "../../components/card";

type WishCardProps = Pick<Wish, "id" | "title" | "priority" | "condition" | "edition" | "imageUrl" | "isOpen"> & {
    onOffer?: () => void;
    offerIsOpen?: boolean;
    offerCount?: number;
    onDelete?: (id: number) => void;
};

const priorityLabels = {
    [WishPriority.High]: "Hoge prioriteit",
    [WishPriority.Normal]: "Middelbare prioriteit",
    [WishPriority.Low]: "Lage prioriteit",
};
const priorityColors = {
    [WishPriority.High]: "danger",
    [WishPriority.Normal]: "warning",
    [WishPriority.Low]: "success",
} as const;
const conditionLabels = {
    [WishCondition.New]: "Nieuw",
    [WishCondition.LikeNew]: "Zo goed als nieuw",
    [WishCondition.Poor]: "In slechte staat",
    [WishCondition.Any]: "Maakt niet uit",
};
const editionLabels = {
    [WishEdition.Dutch]: "Nederlands",
    [WishEdition.English]: "Engels",
    [WishEdition.Any]: "Maakt niet uit",
};

function WishCard({
    id,
    title,
    priority,
    condition,
    edition,
    imageUrl,
    isOpen,
    onOffer,
    offerIsOpen,
    offerCount,
    onDelete,
}: WishCardProps) {
    return (
        <Card hoverable={true} className="wish-card">
            <CardImage
                src={imageUrl}
                alt={title}
                height="180px"
                badge={priorityLabels[priority]}
                badgeColor={priorityColors[priority]}
            />
            <CardContent className="wish-card-details">
                <CardTitle>{title}</CardTitle>
                <CardDescription className="wish-note">Een spel op mijn verlanglijst.</CardDescription>
                <p className="New">Staat: {conditionLabels[condition]}</p>
                <span className="Edition">Editie: {editionLabels[edition]}</span>
                {offerCount !== undefined && (
                    <p>{offerCount} {offerCount === 1 ? "open aanbieding" : "open aanbiedingen"}</p>
                )}
            </CardContent>
            <CardFooter>
                {isOpen && onOffer && (
                    <button type="button" onClick={onOffer} aria-expanded={offerIsOpen}>
                        Aanbod doen
                    </button>
                )}
                {!onOffer && (
                    <Link to="/trading">Bekijk op de ruilpagina</Link>
                )}
                {onDelete && (
                    <button type="button" className="wish-delete" onClick={() => onDelete(id)}>
                        Verwijder
                    </button>
                )}
            </CardFooter>
        </Card>
    );
}

export default WishCard;
