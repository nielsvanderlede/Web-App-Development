import type { TradeOffer } from "../../types/TradeOffer";
import TradeSection from "./components/TradeSection";
import "./trading.css";

function Trading() {
    const incomingOffers: TradeOffer[] = [
        {
            id: 1,
            memberName: "persoon 1",
            offeredGame: "testespel 1",
            requestedGame: "testespel 3",
            direction: "incoming",
        },
    ];

    const outgoingOffers: TradeOffer[] = [
        {
            id: 2,
            memberName: "persoon 2",
            offeredGame: "testspel 2",
            requestedGame: "testspel 1",
            direction: "outgoing",
        },
    ];

    return (
        <section className="trading-page">
            <header className="trading-page-header">
                <div>
                    <h1>Ruilen</h1>
                    <p>Ruil spellen met andere leden.</p>
                </div>
            </header>

            <TradeSection
                headingId="incoming-offers-heading"
                heading="Ontvangen aanbiedingen"
                countText={`${incomingOffers.length} aanbieding wacht op jouw reactie.`}
                offers={incomingOffers}
            />
            <TradeSection
                headingId="outgoing-offers-heading"
                heading="Mijn uitgaande aanbiedingen"
                countText={`${outgoingOffers.length} open aanbieding.`}
                offers={outgoingOffers}
            />
        </section>
    );
}

export default Trading;
