import "./Wishlist.css";
import WishlistForm from "./components/WishlistForm";
import WishCard from "./components/WishCard";

function WishlistPage() {
    return (
        <main className="body-container wishlist-page">
            <header className="page-header">
                <div>
                    <h1>Mijn verlanglijst</h1>
                    <p>Laat andere leden weten welke spellen je zoekt.</p>
                </div>
                <button className="primary-button" type="button">
                    Spel toevoegen
                </button>
            </header>

            <WishlistForm />

            <h2>Mijn wensen</h2>
            <p className="wishlist-count">2 open wensen</p>

            <div className="wish-grid">
                <WishCard
                    title="testspel"
                    priority="high"
                    priorityText="Hoge prioriteit"
                    condition="Nieuw"
                    edition="Nederlands"
                    offers={2}
                />
                <WishCard
                    title="testspel2"
                    priority="low"
                    priorityText="Lage prioriteit"
                    condition="Zo goed als nieuw"
                    edition="Engels"
                    offers={1}
                />
            </div>
        </main>
    );
}

export default WishlistPage;
