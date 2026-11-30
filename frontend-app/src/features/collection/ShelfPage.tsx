import "../catalogue/GameDetail.css";
import { useFetch } from "../../hooks/useFetch";
import GameList from "../catalogue/GameList";
import catalogueStyles from "../catalogue/Catalogue.module.css";
import styles from "../../components/AddGameForm.module.css"
import { useParams } from "react-router-dom";
import { useState } from "react";
import AddGameForm, { type AddGameFormField } from "../../components/AddGameForm";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import * as gamesApi from "../../api/games";
import * as shelvesApi from "../../api/shelves";
import { Input } from "../../components/Input/Input";

enum Condition {
    NEW = "Nieuw",
    GOOD_AS_NEW = "Zo goed als nieuw",
    BAD = "Slecht"
}

export default function ShelfPage() {
    const { id } = useParams();
    const [addGameIsOpen, setAddGameIsOpen] = useState(false);

    const {
        data: games,
        loading: loadingGames,
        error: gamesError,
    } = useFetch(gamesApi.getAll, []);

    const {
        data: shelf,
        loading: loadingShelf,
        error: shelfError,
    } = useFetch(() => shelvesApi.getById(Number(id)), []);

    if (loadingShelf) {
        return <p>Plank laden...</p>
    }

    if (shelfError || !shelf) {
        return <p>{shelfError ?? "Plank niet gevonden."}</p>;
    }

    if (loadingGames) {
        return <p>Spellen laden...</p>;
    }

    if (gamesError || !games) {
        return <p>{gamesError ?? "Spellen niet gevonden."}</p>;
    }

    const gamesOptions: { value: number | undefined; label: string }[] = [{value: undefined, label: "Kies een spel"}];
    games.forEach((game) => gamesOptions.push({ value: Number(game.id), label: game.title }));

    const collectionFields: AddGameFormField[] = [
        {
            name: "game",
            label: "Spel",
            options: gamesOptions
        },
        {
            name: "condition",
            label: "Staat",
            options: [
                { value: undefined, label: "Kies een staat" },
                { value: Condition.NEW, label: Condition.NEW },
                { value: Condition.GOOD_AS_NEW, label: Condition.GOOD_AS_NEW },
                { value: Condition.BAD, label: Condition.BAD },
            ],
        },
    ];

    return (
        <>
            <AddingForms heading={shelf!.title}>
                <button
                    className={styles.primaryButton}
                    type="button"
                    onClick={() => setAddGameIsOpen(!addGameIsOpen) }
                >Voeg spel toe</button>

                <AddGameForm fields={collectionFields} isOpen={addGameIsOpen} onAdd={() => undefined}>
                    <Input type="text" placeholder="Notitie" />
                </AddGameForm>
            </AddingForms>

            <main className={catalogueStyles.gameCatalogueContainer}>
                {loadingGames ? (
                    <div className={catalogueStyles.loading}><i className="fa-solid fa-spinner fa-spin-pulse"></i> Bezig met ophalen van de spellen</div>
                ) : gamesError ? (
                    <div className={catalogueStyles.error}><i className="fa-solid fa-exclamation-triangle"></i> Kon de spellen niet ophalen</div>
                ) : (
                    <GameList filteredGames={games!} />
                )}
            </main>
        </>
    );
}