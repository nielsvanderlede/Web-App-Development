import type { TradeOffer } from "../../types/TradeOffer";
import TradeCard from "./TradeCard";

type TradeSectionProps = {
    headingId: string;
    heading: string;
    countText: string;
    emptyText: string;
    offers: TradeOffer[];
};

function TradeSection({ headingId, heading, countText, emptyText, offers }: TradeSectionProps) {
    return (
        <section className="trade-section" aria-labelledby={headingId}>
            <h2 id={headingId}>{heading}</h2>
            <p className="trade-section-count">{countText}</p>
            {offers.length === 0 ? (
                <p className="trade-empty">{emptyText}</p>
            ) : (
                <div className="trade-list">
                    {offers.map((offer) => (
                        <TradeCard key={offer.id} offer={offer} />
                    ))}
                </div>
            )}
        </section>
    );
}

export default TradeSection;
