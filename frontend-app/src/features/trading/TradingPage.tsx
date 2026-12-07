import type { TradeOffer } from "../../types/TradeOffer";
import TradeSection from "./TradeSection";
import "./Trading.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import { useFetch } from "../../hooks/useFetch";
import * as usersApi from "../../api/users";

function TradingPage() {
    const { user } = useAuth();
    const { data: members, loading: membersLoading, error: membersError } = useFetch(usersApi.getAll, []);
    const otherMembers = (members ?? []).filter((member) => member.id !== user?.id);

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

            <section className="trade-section">
                <h2>Leden</h2>
                {membersError && <p role="alert">Leden laden mislukt.</p>}
                {!membersLoading && !membersError && otherMembers.length === 0 && (
                    <p className="trade-empty">Er zijn nog geen andere leden.</p>
                )}
                {otherMembers.length > 0 && (
                    <div className="trade-list">
                        {otherMembers.map((member) => (
                            <Link className="trade-card" key={member.id} to={`/users/${member.id}/wishlist`}>
                                Verlanglijst van {member.name}
                            </Link>
                        ))}
                    </div>
                )}
            </section>

            <TradeSection
                headingId="incoming-offers-heading"
                heading="Ontvangen aanbiedingen"
                countText={`${incomingOffers.length} ${incomingOffers.length === 1 ? "aanbieding wacht" : "aanbiedingen wachten"} op jouw reactie.`}
                emptyText="Je hebt nog geen ontvangen aanbiedingen."
                offers={incomingOffers}
            />
            <TradeSection
                headingId="outgoing-offers-heading"
                heading="Mijn uitgaande aanbiedingen"
                countText={`${outgoingOffers.length} open ${outgoingOffers.length === 1 ? "aanbieding" : "aanbiedingen"}.`}
                emptyText="Je hebt nog geen uitgaande aanbiedingen."
                offers={outgoingOffers}
            />
        </section>
    );
}

export default TradingPage;
