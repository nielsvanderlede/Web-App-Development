import { useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";
import { useFetch } from "../../hooks/useFetch";
import * as usersApi from "../../api/users";
import * as wishesApi from "../../api/wishes";
import * as gamesApi from "../../api/games";
import * as offersApi from "../../api/offers";
import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormField, AddGameFormValues } from "../../components/AddGameForm";
import WishCard from "./WishCard";
import { WishPriority } from "../../types/Wish";
import "./Wishlist.css";

const priorityOrder = {
    [WishPriority.High]: 0,
    [WishPriority.Normal]: 1,
    [WishPriority.Low]: 2,
};

function MemberWishlistPage() {
    const { id } = useParams();
    const memberId = Number(id);
    const { user } = useAuth();
    const { data: member, error: memberError } = useFetch(() => usersApi.getById(memberId), [memberId]);
    const { data: wishes, loading, error } = useFetch(() => wishesApi.getWishesByUserId(memberId), [memberId]);
    const { data: games, error: gamesError } = useFetch(gamesApi.getAll, []);
    const [selectedWishId, setSelectedWishId] = useState<number | null>(null);
    const [offerError, setOfferError] = useState<string | null>(null);
    const [offerSaved, setOfferSaved] = useState(false);

    const offerFields: AddGameFormField[] = [{
        name: "requestedGameId",
        label: "Gevraagd spel",
        options: [
            { value: "", label: "Kies een spel uit de catalogus" },
            ...(games ?? []).map((game) => ({ value: game.id, label: game.title })),
        ],
    }];

    async function addOffer(values: AddGameFormValues) {
        if (!user || selectedWishId === null) return;
        setOfferError(null);
        setOfferSaved(false);
        try {
            await offersApi.create(selectedWishId, user.id, Number(values.requestedGameId));
            setSelectedWishId(null);
            setOfferSaved(true);
        } catch (err) {
            setOfferError(err instanceof Error ? err.message : "Aanbod opslaan mislukt.");
        }
    }

    return (
        <section className="wishlist-page">
            <h1>Verlanglijst van {member?.name ?? "lid"}</h1>
            {memberError && <p role="alert">Lid laden mislukt.</p>}
            {loading && <p>Wensen laden...</p>}
            {error && <p role="alert">Wensen laden mislukt.</p>}
            {gamesError && <p role="alert">Spellen laden mislukt.</p>}
            {offerError && <p role="alert">{offerError}</p>}
            {offerSaved && <p role="status">Aanbod opgeslagen.</p>}
            <p className="wishlist-count">{wishes?.length ?? 0} open wensen</p>
            <div className="wish-grid">
                {[...(wishes ?? [])].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]).map((wish) => (
                    <div key={wish.id}>
                        <WishCard
                            {...wish}
                            onOffer={user?.id !== memberId ? () => {
                                setSelectedWishId(selectedWishId === wish.id ? null : wish.id);
                                setOfferError(null);
                                setOfferSaved(false);
                            } : undefined}
                            offerIsOpen={selectedWishId === wish.id}
                        />
                        {selectedWishId === wish.id && (
                            <AddGameForm fields={offerFields} isOpen onAdd={addOffer} submitLabel="Aanbod opslaan" />
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default MemberWishlistPage;
