import "../../public/assets/css/navbar.css"
import "../../public/assets/css/catalogue.css";


function Catalogue() {
    return (
        <>
            <div className="nav-container">
                <nav>
                    <header className="nav-header">
                        <h2 className="nav-title">GameShelf</h2>
                        <p className="nav-p">Spelclub Eindhoven</p>
                    </header>
                    <ul className="nav-ul">
                        <li className="nav-li"><i className="fa-solid fa-border-all"></i><a className="nav-link" href="./dashboard.html"> Dashboard</a></li>
                        <li className="nav-li"><i className="fa-solid fa-book"></i><a className="nav-link" href="./catalogue.html"> Catalogus</a></li>
                        <li className="nav-li"><i className="fa-solid fa-folder-open"></i><a className="nav-link" href="/"> Collectie</a>
                        </li>
                        <li className="nav-li"><i className="fa-solid fa-handshake"></i><a className="nav-link" href="./lending.html">
                            Uitlenen</a></li>
                        <li className="nav-li"><i className="fa-solid fa-dice"></i><a className="nav-link" href="/"> Sessies</a></li>
                        <li className="nav-li"><i className="fa-solid fa-star"></i><a className="nav-link" href="/"> Verlanglijst</a></li>
                        <li className="nav-li"><i className="fa-solid fa-user"></i><a className="nav-link" href="/"> Profiel</a></li>
                    </ul>
                    <footer className="nav-footer">
                        <div className="nav-profile">
                            <i className="fa-solid fa-circle-user fa-xl nav-profile-icon"></i>
                            <p className="nav-p">Naam achternaam <br />Lid #001</p>
                        </div>
                    </footer>
                </nav>
            </div>
            <div className="body-container">
                <header className="title-header">
                    <div className="title-header-left">
                        <h1>Spelcatalogus</h1>
                        <p>8 spellen in de database</p>
                    </div>
                    <div className="title-header-right">
                        <button className="btn-add"><i className="fa-solid fa-plus"></i> Spel toevoegen</button>
                    </div>
                </header>
                <div className="filter-bar">
                    <div className="search-bar">
                        <input type="text" placeholder="Zoek op titel..."></input>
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
                    <article className="game-catalogue-item">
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
            </div>
        </>
    );
}

export default Catalogue;