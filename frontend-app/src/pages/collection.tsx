import "../../public/assets/css/collection.css";
import { baseUrl } from "../api/http";
import AddGameForm from "../components/AddGameForm";
import type { AddGameFormField } from "../components/AddGameForm";
import { AddingForms } from "../components/AddingForms/AddingForms";
import Card, { CardContent, CardImage } from "../components/features/card";
import { useFetch } from "../hooks/useFetch";
import { toShelf, type ShelfResponse } from "../types/Shelf";
import type { Shelf } from "./shelf";
import { useNavigate } from "react-router-dom";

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

export default function Collection() {
    function handleRedirect(id: number) {
        navigate(`/shelf/${id}`)
    }

    const navigate = useNavigate();

    const { data: shelves, loading, error } = useFetch<ShelfResponse[], Shelf[]>(
        `${baseUrl}/api/shelves`,
        (raw) => raw.map(toShelf)
    );

    if (loading) {
        return <p>Planken laden...</p>;
    }

    if (error) {
        return <p>{error ?? "Plank niet gevonden."}</p>;
    }

    if (shelves == null) {
        return <p>Planken niet gevonden</p>;
    }

    return (
        <>
            <AddingForms heading="Collectie" >
                <AddGameForm fields={collectionFields} onAdd={() => undefined} />
            </AddingForms>

            <div className="shelves">
                {shelves.map(
                    (shelf: Shelf) => (
                        <Card key={shelf.id} hoverable={true} onClick={() => handleRedirect(shelf.id)} >
                            <CardImage height={"400px"} src={"../../public/assets/images/placeholder.png"} alt="Boardgame Box"></CardImage>
                            <CardContent>
                                <h2 className="shelf-title">{shelf.title}</h2>
                            </CardContent>
                        </Card>
                    )
                )};
            </div>
        </>
    );
}