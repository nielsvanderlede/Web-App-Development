import "./Collection.css";
import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormField, AddGameFormValues } from "../../components/AddGameForm";
import { AddingForms } from "../../components/AddingForms/AddingForms";
import { AddShelfForm } from "./AddShelfForm";
import Card, { CardContent, CardImage } from "../../components/card";
import { useFetch } from "../../hooks/useFetch";
import type { Shelf } from "../../types/Shelf";
import placeholder from "../../assets/images/placeholder.png";
import { useNavigate } from "react-router-dom";
import styles from "../../components/AddGameForm.module.css";
import { useState } from "react";
import * as shelvesApi from "../../api/shelves";
import * as collectionRecordsApi from "../../api/collectionRecords";
import * as gamesApi from "../../api/games";
import { errorMessage } from "../../api/http";
import type { CreateCollectionRecordData } from "../../api/collectionRecords";
import { Condition, Status } from "./collectionRecordEnums";

export default function CollectionPage() {
    const [addGameIsOpen, setAddGameIsOpen] = useState<boolean>(false);
    const [addShelfIsOpen, setAddShelfIsOpen] = useState<boolean>(false);
    
    function handleRedirect(id: number) {
        navigate(`/shelf/${id}`)
    }

    const navigate = useNavigate();

    const {
        data: shelves,
        loading: loadingShelves,
        error: shelvesError,
        setData: setShelves,
    } = useFetch(shelvesApi.getAll, []);

    const [editingShelf, setEditingShelf] = useState<Shelf | null>(null);
    const [saveError, setSaveError] = useState<string | null>(null);

    async function addShelf(title: string, imageUrl: string) {
        try {
            const created = await shelvesApi.create({ title, imageUrl });
            setShelves([...(shelves ?? []), created]);
            setSaveError(null);
        } catch (err) {
            setSaveError(
                errorMessage(err, "De plank kon niet opgeslagen worden"),
            );
        }
    }

    async function updateShelf(updated: Shelf, value: string) {
        setAddShelfIsOpen(false);

        try {
            const saved = await shelvesApi.update(updated.id, {
                title: value,
                imageUrl: updated.imageUrl,
            });
            setShelves((shelves ?? []).map((p) => (p.id === saved.id ? saved : p)));
            setEditingShelf(null);
            setSaveError(null);
        } catch (err) {
            setSaveError(
                errorMessage(err, "De plank kon niet opgeslagen worden"),
            );
        }
    }

    async function deleteShelf(id: number) {
        try {
            await shelvesApi.remove(id);
            setShelves((shelves ?? []).filter((p) => p.id !== id));
            setSaveError(null);
        } catch (err) {
            setSaveError(
                errorMessage(err, "De plank kon niet verwijderd worden"),
            );
        }
    }

    function startEditing(shelf: Shelf) {
        setEditingShelf(shelf);
        setAddShelfIsOpen(true);
    }

    function cancelEdit() {
        setEditingShelf(null);
        setAddShelfIsOpen(false);
    }

    // Loading data for the form that adds a colleciton record to a shelf
    const {
        data: games,
        loading: loadingGames,
        error: gamesError,
    } = useFetch(gamesApi.getAll, []);

    if (loadingShelves) {
        return <p>Planken laden...</p>;
    }

    if (shelvesError || !shelves) {
        return <p>{shelvesError ?? "Planken niet gevonden."}</p>;
    }

    if (loadingGames) {
        return <p>Spellen laden...</p>
    }

    if (gamesError || !games) {
        return <p>{shelvesError ?? "Spellen niet gevonden"}</p>
    }

    const gamesOptions: { value: number | undefined; label: string }[] = [{ value: 0, label: "Kies een spel" }];
    games.forEach((game) => gamesOptions.push({ value: Number(game.id), label: game.title }));

    const shelvesOptions: { value: number | undefined; label: string }[] = [{ value: 0, label: "Kies een plank" }];
    shelves.forEach((shelf) => shelvesOptions.push({ value: Number(shelf.id), label: shelf.title }));

    const collectionFields: AddGameFormField[] = [
        {
            name: "game",
            label: "Spel",
            options: gamesOptions
        },
        {
            name: "shelf",
            label: "Plank",
            options: shelvesOptions
        },
        {
            name: "condition",
            label: "Staat",
            options: [
                { value: "", label: "Kies een staat" },
                { value: Condition.NEW, label: "Nieuw" },
                { value: Condition.GOOD_AS_NEW, label: "Zo goed als nieuw" },
                { value: Condition.BAD, label: "In slechte staat" },
            ],
        },
        {
            name: "note",
            label: "Notitie",
            placeholder: "Notitie"
        }
    ];

    async function addCollectionRecord(values: AddGameFormValues) {
        let condition = Condition.BAD;

        for (const key in Condition) {
            if (Condition[key as keyof typeof Condition] == values.condition) {
                condition = Condition[key as keyof typeof Condition];
            }
        }

        const collectionRecord: CreateCollectionRecordData = {
            shelfId: Number(values.shelfId),
            gameId: Number(values.gameId),
            condition: condition,
            status: Status.NOT_PLAYED,
            numberOfPlays: 0,
            note: values.note
        };

        try {
            await collectionRecordsApi.create(collectionRecord)
            setSaveError(null);
        } catch (err) {
            setSaveError(
                errorMessage(err, "Het spel kon niet opgeslagen worden"),
            );
        }
    }

    return (
        <>
            <AddingForms heading="Collectie" >
                <div className="forms-buttons">
                    <button
                        className={styles.primaryButton}
                        type="button"
                        onClick={() => { setAddGameIsOpen(!addGameIsOpen); setAddShelfIsOpen(false); }}
                    >Voeg spel toe</button>

                    <button
                        className={styles.primaryButton}
                        type="button"
                        onClick={() => {
                            setAddGameIsOpen(false);

                            if (editingShelf) {
                                cancelEdit();
                                setAddShelfIsOpen(true);
                            }
                            else {
                                setAddShelfIsOpen(!addShelfIsOpen);
                            }
                        }}
                    >Voeg plank toe</button>
                </div>

                <AddGameForm fields={collectionFields} isOpen={addGameIsOpen} onAdd={addCollectionRecord} />
                <AddShelfForm isOpen={addShelfIsOpen} editingShelf={editingShelf} onAdd={addShelf} onUpdate={updateShelf} onCancel={cancelEdit} />
            </AddingForms>

            {saveError && <p>{saveError}</p>}

            <div className="shelves">
                {shelves.map(
                    (shelf: Shelf) => (
                        <Card key={shelf.id} hoverable={true}>
                            <CardImage height={"400px"} src={placeholder} alt="Image on shelf" onClick={() => handleRedirect(shelf.id)} />
                            <CardContent>
                                <h2 className="shelf-title">{shelf.title}</h2>
                                <button
                                    className={styles.primaryButton}
                                    type="button"
                                    onClick={() => {
                                        setAddGameIsOpen(false);

                                        if (editingShelf) {
                                            cancelEdit();
                                        }
                                        else {
                                            startEditing(shelf)
                                        }
                                    }}
                                >Pas aan</button>
                                <button
                                    className={styles.primaryButton}
                                    type="button"
                                    onClick={() => deleteShelf(shelf.id)}
                                >Verwijder</button>
                            </CardContent>
                        </Card>
                    )
                )}
            </div>
        </>
    );
}