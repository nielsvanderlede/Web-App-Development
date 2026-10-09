import { useNavigate } from "react-router-dom";
import "../../public/assets/css/catalogue.css";
import { Input } from "../components/Input/Input";
import Button from "../components/Button";

function Catalogue() {
    const navigate = useNavigate();

    function handleRedirect() {
        navigate('/game')
    }

    return (
        <>
            <header className="title-header">
                <div className="title-header-left">
                    <h1>Spelcatalogus</h1>
                    <p>8 spellen in de database</p>
                </div>
                <div className="title-header-right">
                    <Button text="+ Spel toevoegen" navigateTo="" size="lg"/>
                </div>
            </header>
            <div className="filter-bar">
                <div className="search-bar">
                    <Input type="text" placeholder="Zoek op titel..."/>
                </div>
            </div>
            <div className="filter-cards">
                <span className="filter-card-item active">Alle</span>
                <span className="filter-card-item">Strategie</span>
                <span className="filter-card-item">Familie</span>
                <span className="filter-card-item">Engine-building</span>
                <span className="filter-card-item">Coöperatief</span>
                <span className="filter-card-item">Kaartdraft</span>
                <span className="filter-card-item">Abstract</span>
                <span className="filter-card-item">Worker Placement</span>
                <span className="filter-card-item">Asymmetrisch</span>
            </div>
            <main className="game-catalogue-container">
                <article className="game-catalogue-item" onClick={() => handleRedirect()} >
                    <div className="game-catalogue-item-image-container">
                        <img src="https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=400&h=300&fit=crop&auto=format"
                            alt="" className="game-catalogue-image" />
                        <span className="game-catalogue-item-image-badge">Strategie</span>
                    </div>
                    <div className="game-catalogue-item-text-container">
                        <h3>Spel naam</h3>
                        <p>Spel beschrijving</p>
                        <div className="game-catalogue-item-details">
                            <span className="game-catalogue-players">
                                <i className="fa-solid fa-user"></i>
                                1-5
                            </span>
                            <span className="game-catalogue-playing-time">
                                <i className="fa-solid fa-clock"></i>
                                60-90 min
                            </span>
                            <div className="game-catalogue-stars-container">
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                                <i className="fa-solid fa-star"></i>
                            </div>
                        </div>
                    </div>

                </article>
            </main>
        </>
    );
}

export default Catalogue;