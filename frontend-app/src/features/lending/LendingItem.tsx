import { Card, CardTitle, CardDescription, CardContent } from "../../components/card";
import Badge from '../../components/Badge'
import Button from "../../components/Button";
import type { Box } from "../../types/Box";
import { boxConditionLabels } from "../../types/Box";

export type LendingItemProps = {
    box: Box;
    // Je eigen doos: geen knop "Lenen".
    isOwn: boolean;
    requested: boolean;
    requesting: boolean;
    // Melding van de API, bijv. "Je hebt al een openstaande aanvraag voor deze doos."
    error?: string;
    onLend: () => void;
}

export default function LendingItem({ box, isOwn, requested, requesting, error, onLend }: LendingItemProps) {
    return (
        <Card direction="row" hoverable={true} className="lending-item">
            <CardContent className="lending-item-content">
                <div className="lending-item-main">
                    <img src={box.game.imageUrl} alt={box.game.title} className="lending-item-image" />
                    <div className="lending-item-info">
                        <CardTitle className="lending-item-title">{box.game.title}</CardTitle>
                        <CardDescription className="lending-item-meta">
                            Eigenaar: {box.owner.name} &middot; Staat: {boxConditionLabels[box.condition]}
                        </CardDescription>
                        {error && <p className="lending-error">{error}</p>}
                    </div>
                </div>
                <div className="lending-item-status">
                <Badge
                    text={box.isAvailable ? "Beschikbaar" : "Uitgeleend"}
                    color={box.isAvailable ? "success" : "danger"}
                />
                {!isOwn && (requested
                    ? <Badge text="Aangevraagd" color="muted" />
                    : <Button text={requesting ? "Bezig..." : "Lenen"} size="md" onClick={onLend} disabled={requesting} />
                )}
                </div>
            </CardContent>
        </Card>
    );
}
