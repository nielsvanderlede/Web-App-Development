import "../../public/assets/css/navbar.css"
import "../../public/assets/css/lending.css";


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
                        <h1>Uitleendienst</h1>
                        <p>4 van 6 exemplaren beschikbaar</p>
                    </div>
                    <div className="title-header-right">
                        <button className="btn-add">Mijn aanvragen</button>
                    </div>
                </header>
                <div className="category-bar">
                    <span className="category-card-item active">Alle</span>
                    <span className="category-card-item">Uitgeleend</span>
                    <span className="category-card-item">Beschikbaar</span>
                </div>
                <div className="lending-list">
                    <article className="lending-item">
                        <div className="lending-item-main">
                            <img src="/assets/images/games/catan.jpg" alt="Catan" className="lending-item-image" />
                            <div className="lending-item-info">
                                <h3 className="lending-item-title">Catan</h3>
                                <p className="lending-item-meta">Eigenaar: Lars Bakker &middot; Staat: Goed</p>
                            </div>
                        </div>
                        <div className="lending-item-status">
                            <span className="lending-badge badge-available">Beschikbaar</span>
                        </div>
                    </article>
                    <article className="lending-item">
                        <div className="lending-item-main">
                            <img src="/assets/images/games/ticket-to-ride.jpg" alt="Ticket to Ride: Europa" className="lending-item-image" />
                            <div className="lending-item-info">
                                <h3 className="lending-item-title">Ticket to Ride: Europa</h3>
                                <p className="lending-item-meta">Eigenaar: Emma de Vries &middot; Staat: Uitstekend</p>
                                <p className="lending-item-loaned">Uitgeleend aan Sophie Janssen t/m 22 sep 2026</p>
                            </div>
                        </div>
                        <div className="lending-item-status">
                            <span className="lending-badge badge-loaned">Uitgeleend</span>
                        </div>
                    </article>
                    <article className="lending-item">
                        <div className="lending-item-main">
                            <img src="/assets/images/games/pandemic.jpg" alt="Pandemic" className="lending-item-image" />
                            <div className="lending-item-info">
                                <h3 className="lending-item-title">Pandemic</h3>
                                <p className="lending-item-meta">Eigenaar: Noor Meijer &middot; Staat: Goed</p>
                            </div>
                        </div>
                        <div className="lending-item-status">
                            <span className="lending-badge badge-available">Beschikbaar</span>
                        </div>
                    </article>
                    <article className="lending-item">
                        <div className="lending-item-main">
                            <img src="/assets/images/games/7-wonders.jpg" alt="7 Wonders" className="lending-item-image" />
                            <div className="lending-item-info">
                                <h3 className="lending-item-title">7 Wonders</h3>
                                <p className="lending-item-meta">Eigenaar: Daan Smit &middot; Staat: Uitstekend</p>
                            </div>
                        </div>
                        <div className="lending-item-status">
                            <span className="lending-badge badge-available">Beschikbaar</span>
                        </div>
                    </article>
                    <article className="lending-item">
                        <div className="lending-item-main">
                            <img src="/assets/images/games/root.jpg" alt="Root" className="lending-item-image" />
                            <div className="lending-item-info">
                                <h3 className="lending-item-title">Root</h3>
                                <p className="lending-item-meta">Eigenaar: Emma de Vries &middot; Staat: Zeer goed</p>
                            </div>
                        </div>
                        <div className="lending-item-status">
                            <span className="lending-badge badge-loaned">Uitgeleend</span>
                        </div>
                    </article>
                </div>
            </div>
        </>
    );
}

export default Catalogue;