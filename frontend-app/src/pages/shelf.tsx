import "../../public/assets/css/game.css";
import { useFetch } from "../hooks/useFetch";
import { baseUrl } from "../api/http";
import GameList from "./catalogue/components/GameList";
import catalogueStyles from "./catalogue/Catalogue.module.css";
import styles from "../components/AddGameForm.module.css"
import { useParams } from "react-router-dom";
import { type Shelf } from "../types/Shelf";
import { useState } from "react";
import AddGameForm, { type AddGameFormField } from "../components/AddGameForm";
import { AddingForms } from "../components/AddingForms/AddingForms";
import * as gamesApi from "../api/games.tsx";
import * as shelvesApi from "../api/shelves.tsx";

const collectionFields: AddGameFormField[] = [
    {
        name: "game",
        label: "Spel",
        options: [
            { value: "", label: "Kies een spel uit de catalogus" },
            { value: "testspel", label: "testspel" },
            { value: "testspel2", label: "testspel2" },
        ],
    },
    {
        name: "condition",
        label: "Staat",
        options: [
            { value: "", label: "Kies een staat" },
            { value: "Nieuw", label: "Nieuw" },
            { value: "Zo goed als nieuw", label: "Zo goed als nieuw" },
            { value: "In slechte staat", label: "In slechte staat" },
        ],
    },
];

export type { Shelf };

export default function Shelf() {
    const { id } = useParams();
    const [addGameIsOpen, setAddGameIsOpen] = useState(false);

    const {
        data: games,
        loading: loadingGames,
        error: gamesError,
        setData: setGames,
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
                    <GameList filteredGames={games!} />
                )}
            </main>
        </>
    );
}