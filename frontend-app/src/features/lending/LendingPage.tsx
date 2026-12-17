import { Link } from "react-router-dom";
import "./Lending.css";
import TitleHeader from "../../components/TitleHeader";
import LendingCategory, { type Category } from "./LendingCategory";
import { useState } from "react";
import LendingItem from "./LendingItem";
import OfferBoxModal from "./OfferBoxModal";
import Button from "../../components/Button";
import { Card, CardContent, CardDescription } from "../../components/card";
import { useFetch } from "../../hooks/useFetch";
import { useAuth } from "../../auth/useAuth";
import * as boxesApi from "../../api/boxes";
import type { CreateBoxData } from "../../api/boxes";
import { ApiError, errorMessage } from "../../api/http";
import type { Box } from "../../types/Box";

function LendingPage() {
    const { user } = useAuth();
    const { data, loading, error, setData } = useFetch<Box[]>(boxesApi.getAll, []);
    const [activeCategory, setActiveCategory] = useState<Category>("Alle");
    const [isModalOpen, setIsModalOpen] = useState(false);
    // Per doos-id; op de pagina bewaard, zodat het niet verdwijnt als je van filter wisselt.
    const [requestedIds, setRequestedIds] = useState<number[]>([]);
    const [requestingIds, setRequestingIds] = useState<number[]>([]);
    const [lendErrors, setLendErrors] = useState<Record<number, string>>({});

    const lendingList = data ?? [];
    // Telt het totaal, niet het aantal na filteren.
    const availableCount = lendingList.filter((box) => box.isAvailable).length;

    const filteredList = lendingList.filter((box) => {
        if (activeCategory === "Beschikbaar") return box.isAvailable
        if (activeCategory === "Uitgeleend") return !box.isAvailable
        return true
    });

    // Fouten gooien we bewust door: OfferBoxModal toont ze bij het juiste veld.
    async function handleOfferBox(newBox: CreateBoxData) {
        const created = await boxesApi.create(newBox);
        // Op dezelfde plek als na herladen: de API sorteert op titel.
        setData((prev) => [...(prev ?? []), created].sort((a, b) => a.game.title.localeCompare(b.game.title)));
    }

    async function handleLend(boxId: number) {
        setRequestingIds((prev) => [...prev, boxId]);
        setLendErrors((prev) => {
            const rest = { ...prev };
            delete rest[boxId];
            return rest;
        });
        try {
            await boxesApi.requestLoan(boxId);
            setRequestedIds((prev) => [...prev, boxId]);
        } catch (err) {
            // 404 = de doos staat niet meer op de uitleenlijst; de API stuurt dan alleen "Not Found".
            const message = err instanceof ApiError && err.status === 404
                ? "Deze doos staat niet meer op de uitleenlijst."
                : errorMessage(err, "De aanvraag is niet gelukt. Probeer het later opnieuw.");
            setLendErrors((prev) => ({ ...prev, [boxId]: message }));
        } finally {
            setRequestingIds((prev) => prev.filter((id) => id !== boxId));
        }
    }

    function renderList() {
        if (loading) {
            return <p className="lending-list">Uitleenlijst laden...</p>;
        }
        if (error) {
            return <p className="lending-list lending-error">De uitleenlijst kon niet worden geladen: {error}</p>;
        }
        if (lendingList.length === 0) {
            return (
                <Card className="lending-empty">
                    <CardContent>
                        <CardDescription>Nog geen dozen op de uitleenlijst</CardDescription>
                        <Button text="Doos aanbieden" size="md" onClick={() => setIsModalOpen(true)} />
                    </CardContent>
                </Card>
            );
        }
        if (filteredList.length === 0) {
            return <p className="lending-list">Geen dozen in deze categorie.</p>;
        }
        return (
            <div className="lending-list">
                {filteredList.map((box) => (
                    <LendingItem
                        key={box.id}
                        box={box}
                        isOwn={box.owner.id === user?.id}
                        requested={requestedIds.includes(box.id)}
                        requesting={requestingIds.includes(box.id)}
                        error={lendErrors[box.id]}
                        onLend={() => handleLend(box.id)}
                    />
                ))}
            </div>
        );
    }

    return (
        <>
            <TitleHeader
                title="Uitleendienst"
                subtitle={loading || error ? undefined : `${availableCount} van ${lendingList.length} exemplaren beschikbaar`}
            >
                {/* Tijdens laden of bij een fout niet: dan kan de nieuwe doos niet in de lijst komen. */}
                {!loading && !error && (
                    <button type="button" className="button button-md lending-header-button" onClick={() => setIsModalOpen(true)}>
                        Doos aanbieden
                    </button>
                )}
                <Link to="/loans" className="button button-md">Mijn aanvragen</Link>
            </TitleHeader>
            <LendingCategory activeCategory={activeCategory} onSelectCategory={setActiveCategory} />
            {renderList()}
            {isModalOpen && (
                <OfferBoxModal onClose={() => setIsModalOpen(false)} onOfferBox={handleOfferBox} />
            )}
        </>
    );
}

export default LendingPage;
