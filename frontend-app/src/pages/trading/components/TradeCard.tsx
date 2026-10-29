import type { TradeOffer } from "../../../types/TradeOffer";
import Card, {
    CardHeader,
    CardContent,
    CardFooter,
} from "../../../components/features/card";

type TradeCardProps = {
    offer: TradeOffer;
};

function TradeCard({ offer }: TradeCardProps) {
    const isIncoming = offer.direction === "incoming";

    return (
        <Card hoverable={true} className="trade-card">
            <CardHeader className="trade-card-member">
                <i className="fa-solid fa-circle-user" aria-hidden="true"></i>
                <strong>{offer.memberName}</strong>
            </CardHeader>

            <CardContent className="trade-card-exchange">
                <div>
                    <small>{isIncoming ? `${offer.memberName} biedt jou` : "Jij biedt"}</small>
                    <strong>{offer.offeredGame}</strong>
                </div>

                <i className="fa-solid fa-arrow-right-arrow-left" aria-hidden="true"></i>

                <div>
                    <small>{isIncoming ? `${offer.memberName} vraagt` : "Jij vraagt"}</small>
                    <strong>{offer.requestedGame}</strong>
                </div>
            </CardContent>

            <CardFooter className="trade-card-actions">
                {isIncoming ? (
                    <>
                        <button type="button" className="trade-button trade-button--primary">Accepteren</button>
                        <button type="button" className="trade-button trade-button--secondary">Afwijzen</button>
                    </>
                ) : (
                    <button type="button" className="trade-button trade-button--secondary">Annuleren</button>
                )}
            </CardFooter>
        </Card>
    );
}

export default TradeCard;
