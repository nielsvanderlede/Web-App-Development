import "../../public/assets/css/collection.css";

export default function Collection() {
    return (
        <>
            <div className="body-container">
                <h1>Collectie</h1>
                <div className="shelves">
                    <div className="shelf">
                        <div className="image-container"></div>
                        <h2>Plank 1</h2>
                    </div>
                    <div className="shelf">
                        <div className="image-container"></div>
                        <h2>Plank 2</h2>
                    </div>
                    <div className="shelf">
                        <div className="image-container"></div>
                        <h2>Plank 3</h2>
                    </div>
                </div>
            </div>
        </>
    );
}