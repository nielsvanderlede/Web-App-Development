import "../catalogue/GameDetail.css";
import { useFetch } from "../../hooks/useFetch";
import GameList from "../catalogue/GameList";
import catalogueStyles from "../catalogue/Catalogue.module.css";
import styles from "../../components/AddGameForm.module.css"
import { useNavigate, useParams } from "react-router-dom";
import { useContext, useState } from "react";
import AddGameForm, { type AddGameFormField, type AddGameFormValues } from "../../components/AddGameForm";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import * as shelvesApi from "../../api/shelves";
import * as gamesApi from "../../api/games";
import * as collectionRecordsApi from "../../api/collectionRecords";
import { Condition, Status } from "./collectionRecordEnums";
import type { CreateCollectionRecordData } from "../../api/collectionRecords";
import { errorMessage } from "../../api/http";
import { AuthContext } from "../../auth/AuthContext";
import CollectionRecordList from "./CollectionRecordList";

export default function ShelfPage() {
    const { id } = useParams();
    const [addGameIsOpen, setAddGameIsOpen] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);
    const user = useContext(AuthContext)!.user;
    const navigate = useNavigate();

    const {
        data: collectionRecords,
        loading: loadingCollectionRecords,
        error: collectionRecordsError,
        setData: setCollectionRecords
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
                { value: Condition.NEW, label: "Nieuw" },
                { value: Condition.GOOD_AS_NEW, label: "Zo goed als nieuw" },
                { value: Condition.BAD, label: "Slecht" },
            ],
        },
        {
            name: "note",
            label: "Notitie",
            placeholder: "Notitie"
        }
    ];

    async function addCollectionRecord(values: AddGameFormValues) {
        const collectionRecordData: CreateCollectionRecordData = {
            userId: user!.id,
            shelfId: Number(id),
            gameId: Number(values.game),
            condition: Number(values.condition) as Condition,
            status: Status.NOT_PLAYED,
            numberOfPlays: 0,
            note: values.note
        };

        try {
            const collectionRecord = await collectionRecordsApi.create(collectionRecordData);
            setCollectionRecords([...collectionRecords!, collectionRecord]);
            setSaveError(null);
        } catch (err) {
            setSaveError(
                errorMessage(err, "Het spel kon niet opgeslagen worden"),
            );
        }
    }

    function navigateToCollectionRecord(id: string) {
        navigate(`/collectionrecord/${id}`);
    }

    return (
        <>
            <AddingForms heading={shelf!.title}>
                <button
                    className={styles.primaryButton}
                    type="button"
                    onClick={() => setAddGameIsOpen(!addGameIsOpen) }
                >Voeg spel toe</button>

                <AddGameForm fields={collectionFields} isOpen={addGameIsOpen} onAdd={addCollectionRecord} />
            </AddingForms>

            {saveError && <p>{saveError}</p>}

            <main className={catalogueStyles.gameCatalogueContainer}>
                {loadingGames ? (
                    <div className={catalogueStyles.loading}><i className="fa-solid fa-spinner fa-spin-pulse"></i> Bezig met ophalen van de spellen</div>
                ) : gamesError ? (
                    <div className={catalogueStyles.error}><i className="fa-solid fa-exclamation-triangle"></i> Kon de spellen niet ophalen</div>
                    ) : (
                        <CollectionRecordList handleRedirect={navigateToCollectionRecord} filteredCollectionRecords={collectionRecords} filteredGames={collectionRecords.map(collectionRecord => games.filter(game => Number(collectionRecord.gameId) == Number(game.id))[0])} />
                )}
            </main>
        </>
    );
}