import { useState } from "react";
import "./Wishlist.css";
import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormField, AddGameFormValues } from "../../components/AddGameForm";
import WishCard from "./WishCard";
import { useFetch } from "../../hooks/useFetch";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import styles from "../../components/AddGameForm.module.css";
import * as wishesApi from "../../api/wishes";
import * as gamesApi from "../../api/games";
import type { Game } from "../../types/Game";
import { useAuth } from "../../auth/useAuth";
import { errorMessage } from "../../api/http";
import { WishPriority, WishCondition, WishEdition } from "../../types/Wish";

const priorityOrder = {
    [WishPriority.High]: 0,
    [WishPriority.Normal]: 1,
    [WishPriority.Low]: 2,
};

function WishlistPage() {
    const [addGameIsOpen, setAddGameIsOpen] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);
    const { user } = useAuth();
    const { data: games, error: gamesError } = useFetch<Game[]>(gamesApi.getAll, []);

    const { data: wishes, loading, error, setData: setWishes } =
        useFetch(wishesApi.getMine, [user?.id]);
    const openWishes = [...(wishes ?? [])]
        .filter((wish) => wish.isOpen)
        .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    const fulfilledWishes = (wishes ?? []).filter((wish) => !wish.isOpen);

    const wishlistFields: AddGameFormField[] = [
        {
            name: "gameId",
            label: "Spel",
            options: [
                { value: "", label: "Kies een spel uit de catalogus" },
                ...(games ?? []).map((game) => ({ value: String(game.id), label: game.title })),
            ],
        },
        {
            name: "priority",
            label: "Prioriteit",
            options: [
                { value: "", label: "Kies een prioriteit" },
                { value: WishPriority.High, label: "Hoge prioriteit" },
                { value: WishPriority.Normal, label: "Middelbare prioriteit" },
                { value: WishPriority.Low, label: "Lage prioriteit" },
            ],
        },
        {
            name: "condition",
            label: "Staat",
            options: [
                { value: "", label: "Kies een staat" },
                { value: WishCondition.New, label: "Nieuw" },
                { value: WishCondition.LikeNew, label: "Zo goed als nieuw" },
                { value: WishCondition.Poor, label: "In slechte staat" },
                { value: WishCondition.Any, label: "Maakt niet uit" },
            ],
        },
        {
            name: "edition",
            label: "Editie",
            options: [
                { value: "", label: "Kies een editie" },
                { value: WishEdition.Dutch, label: "Nederlands" },
                { value: WishEdition.English, label: "Engels" },
                { value: WishEdition.Any, label: "Maakt niet uit" },
            ],
        },
    ];

    async function addWish(values: AddGameFormValues) {
        const { gameId, priority, condition, edition } = values;
        setSaveError(null);
        try {
            const created = await wishesApi.create({
                gameId: Number(gameId),
                priority: priority as WishPriority,
                condition: condition as WishCondition,
                edition: edition as WishEdition,
            });
            // Toon de wens pas nadat de API hem in de database heeft opgeslagen.
            setWishes((current) => [...(current ?? []), created]);
            setAddGameIsOpen(false);
        } catch (err) {
            setSaveError(errorMessage(err, "Wens opslaan mislukt."));
        }
    }

    async function deleteWish(id: number) {
        if (!window.confirm("Weet je zeker dat je deze wens wilt verwijderen?")) return;
        setSaveError(null);
        try {
            await wishesApi.remove(id);
            setWishes((current) => (current ?? []).filter((wish) => wish.id !== id));
        } catch (err) {
            setSaveError(errorMessage(err, "Wens verwijderen mislukt."));
        }
    }

    return (
        <section className="wishlist-page">
            <AddingForms heading="Mijn verlanglijst" description="Laat andere leden weten welke spellen je zoekt.">
                <button
                    className={styles.primaryButton}
                    type="button"
                    onClick={() => { setAddGameIsOpen(!addGameIsOpen); }}
                    aria-expanded={addGameIsOpen}
                >
                    Voeg spel toe
                </button>
                <AddGameForm fields={wishlistFields} isOpen={addGameIsOpen} onAdd={addWish} />
                {gamesError && <p role="alert">Spellen laden mislukt.</p>}
            </AddingForms>

            {loading && <p>Wensen laden...</p>}
            {error && <p role="alert">Wensen laden mislukt.</p>}
            {saveError && <p role="alert">{saveError}</p>}
            {!loading && !error && wishes?.length === 0 && <p>Je hebt nog geen wensen.</p>}

            {!loading && !error && wishes && wishes.length > 0 && (
                <>
                    <h2>Open wensen</h2>
                    <p className="wishlist-count">{openWishes.length} open wensen</p>
                    {openWishes.length === 0 && <p>Je hebt geen open wensen.</p>}
                    <div className="wish-grid">
                        {openWishes.map((wish) => (
                            <WishCard key={wish.id} {...wish} offerCount={wish.openOfferCount} onDelete={deleteWish} />
                        ))}
                    </div>

                    <h2>Vervulde wensen</h2>
                    {fulfilledWishes.length === 0 && <p>Je hebt nog geen vervulde wensen.</p>}
                    <div className="wish-grid">
                        {fulfilledWishes.map((wish) => (
                            <WishCard key={wish.id} {...wish} offerCount={wish.openOfferCount} onDelete={deleteWish} />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}

export default WishlistPage;
