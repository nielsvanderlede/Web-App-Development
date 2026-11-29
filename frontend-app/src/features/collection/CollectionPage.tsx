import "./Collection.css";
import AddGameForm from "../../components/AddGameForm";
import type { AddGameFormField } from "../../components/AddGameForm";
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
        name: "shelf",
        label: "Plank",
        options: [
            { value: "", label: "Kies een plank" },
            { value: "Plank 1", label: "Plank 1" },
            { value: "Plank 2", label: "Plank 2" },
            { value: "Plank 3", label: "Plank 3" },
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

export default function CollectionPage() {
    const [addGameIsOpen, setAddGameIsOpen] = useState<boolean>(false);
    const [addShelfIsOpen, setAddShelfIsOpen] = useState<boolean>(false);
    
    function handleRedirect(id: number) {
        navigate(`/shelf/${id}`)
    }

    const navigate = useNavigate();

    const {
        data: shelves,
        loading,
        error,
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
                err instanceof Error ? err.message : "De plank kon niet opgeslagen worden",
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
                err instanceof Error ? err.message : "De plank kon niet opgeslagen worden",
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
                err instanceof Error ? err.message : "De plank kon niet verwijderd worden",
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

    if (loading) {
        return <p>Planken laden...</p>;
    }

    if (error || !shelves) {
        return <p>{error ?? "Planken niet gevonden."}</p>;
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

                <AddGameForm fields={collectionFields} isOpen={addGameIsOpen} onAdd={() => undefined} />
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