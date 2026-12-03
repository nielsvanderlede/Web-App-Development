import "../catalogue/GameDetail.css";
import { useFetch } from "../../hooks/useFetch";
import GameList from "../catalogue/GameList";
import catalogueStyles from "../catalogue/Catalogue.module.css";
import styles from "../../components/AddGameForm.module.css"
import { useParams } from "react-router-dom";
import { useState } from "react";
import AddGameForm, { type AddGameFormField } from "../../components/AddGameForm";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import * as shelvesApi from "../../api/shelves";
import * as gamesApi from "../../api/games";
import * as collectionRecordsApi from "../../api/collectionRecords";
import { Condition } from "./collectionRecordEnums";

export default function ShelfPage() {
    const { id } = useParams();
    const [addGameIsOpen, setAddGameIsOpen] = useState(false);

    const {
        data: collectionRecords,
        loading: loadingCollectionRecords,
        error: collectionRecordsError,
    } = useFetch(() => shelvesApi.getCollectionRecords(Number(id)), []);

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

    if (loadingCollectionRecords || loadingGames) {
        return <p>Spellen laden...</p>;
    }

    if (collectionRecordsError || !collectionRecords || gamesError || !games) {
        return <p>{collectionRecordsError ?? "Spellen niet gevonden."}</p>;
    }

    const gamesOptions: { value: number | undefined; label: string }[] = [{ value: undefined, label: "Kies een spel" }];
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
        {
            name: "note",
            label: "Notitie",
            placeholder: "Notitie"
        }
    ];

    return (
        <>
            <AddingForms heading={shelf!.title}>
                <button
                    className={styles.primaryButton}
                    type="button"
                    onClick={() => setAddGameIsOpen(!addGameIsOpen) }
                >Voeg spel toe</button>

                <AddGameForm fields={collectionFields} isOpen={addGameIsOpen} onAdd={() => undefined} />
            </AddingForms>

            <main className={catalogueStyles.gameCatalogueContainer}>
                {loadingGames ? (
                    <div className={catalogueStyles.loading}><i className="fa-solid fa-spinner fa-spin-pulse"></i> Bezig met ophalen van de spellen</div>
                ) : gamesError ? (
                    <div className={catalogueStyles.error}><i className="fa-solid fa-exclamation-triangle"></i> Kon de spellen niet ophalen</div>
                    ) : (
                        <GameList filteredGames={collectionRecords.map(collectionRecord => games.filter(game => Number(collectionRecord.gameId) == Number(game.id))[0])} />
                )}
            </main>
        </>
    );
}