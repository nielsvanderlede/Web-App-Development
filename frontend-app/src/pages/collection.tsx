import "../../public/assets/css/collection.css";
import { InputField } from "../components/InputField/InputField";

export default function Collection() {
    return (
        <>
            <h1 className="collection-title">Collectie</h1>
            <div className="shelves">
                <div className="shelf">
                    <div className="image-container">
                        <img className="collection-img" src={"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.oD4XDWvYQ4xiIuehCuNlBwHaGJ%3Fr%3D0%26pid%3DApi&f=1&ipt=88e296e4ed09acee75f52b6f4044036d1478177722e855c9ffc00416eaa153bc&ipo=images"} alt="Boardgame Box"></img>
                    </div>
                    <h2 className="shelf-title">Plank 1</h2>
                </div>
                <div className="shelf">
                    <div className="image-container">
                        <img className="collection-img" src={"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.oD4XDWvYQ4xiIuehCuNlBwHaGJ%3Fr%3D0%26pid%3DApi&f=1&ipt=88e296e4ed09acee75f52b6f4044036d1478177722e855c9ffc00416eaa153bc&ipo=images"} alt="Boardgame Box"></img>
                    </div>
                    <h2 className="shelf-title">Plank 2</h2>
                </div>
                <div className="shelf">
                    <div className="image-container">
                        <img className="collection-img" src={"https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.oD4XDWvYQ4xiIuehCuNlBwHaGJ%3Fr%3D0%26pid%3DApi&f=1&ipt=88e296e4ed09acee75f52b6f4044036d1478177722e855c9ffc00416eaa153bc&ipo=images"} alt="Boardgame Box"></img>
                    </div>
                    <h2 className="shelf-title">Plank 3</h2>
                </div>
            </div>

            <InputField type="radio" />
        </>
    );
}