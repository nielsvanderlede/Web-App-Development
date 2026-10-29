import "../../public/assets/css/collection.css";
import AddGameForm from "../components/AddGameForm";
import type { AddGameFormField } from "../components/AddGameForm";
import Card, { CardContent, CardImage } from "../components/features/card";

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
    return (
        <>
            <AddGameForm
                heading="Collectie"
                fields={collectionFields}
                onAdd={() => undefined}
            />
            <div className="shelves">
                <Card hoverable={true}>
                    <CardImage height={"400px"} src={"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.oD4XDWvYQ4xiIuehCuNlBwHaGJ%3Fr%3D0%26pid%3DApi&f=1&ipt=88e296e4ed09acee75f52b6f4044036d1478177722e855c9ffc00416eaa153bc&ipo=images"} alt="Boardgame Box"></CardImage>
                    <CardContent>
                        <h2 className="shelf-title">Plank 1</h2>
                    </CardContent>
                </Card>
                <Card hoverable={true}>
                    <CardImage height={"400px"} src={"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.oD4XDWvYQ4xiIuehCuNlBwHaGJ%3Fr%3D0%26pid%3DApi&f=1&ipt=88e296e4ed09acee75f52b6f4044036d1478177722e855c9ffc00416eaa153bc&ipo=images"} alt="Boardgame Box"></CardImage>
                    <CardContent>
                        <h2 className="shelf-title">Plank 1</h2>
                    </CardContent>
                </Card>
                <Card hoverable={true}>
                    <CardImage height={"400px"} src={"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.oD4XDWvYQ4xiIuehCuNlBwHaGJ%3Fr%3D0%26pid%3DApi&f=1&ipt=88e296e4ed09acee75f52b6f4044036d1478177722e855c9ffc00416eaa153bc&ipo=images"} alt="Boardgame Box"></CardImage>
                    <CardContent>
                        <h2 className="shelf-title">Plank 1</h2>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}