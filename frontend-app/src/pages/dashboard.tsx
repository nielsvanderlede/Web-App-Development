import "../../public/assets/css/dashboard.css";
import placeholder from '../../public/assets/images/placeholder.png'; // Tell webpack this JS file uses this image

function Home() {
    return (
        <>
            <header>
                <h1 className="header-text">Dashboard</h1>
                <p className="header-text">Welkom terug, [voornaam] - hier is het overzicht</p>
            </header>
            <div className="dashboard-summary">
                <div className="dashboard-summary-row">
                    <div className="dashboard-summary-item outline">
                        <i className="fa-solid fa-folder-open fa-xl"></i>
                        <h3>Item</h3>
                        <p>Sum van items</p>
                    </div>
                    <div className="dashboard-summary-item outline">
                        <i className="fa-solid fa-folder-open fa-xl"></i>
                        <h3>Item</h3>
                        <p>Sum van items</p>
                    </div>
                </div>
                <div className="dashboard-summary-row">
                    <div className="dashboard-summary-item outline">
                        <i className="fa-solid fa-folder-open fa-xl"></i>
                        <h3>Item</h3>
                        <p>Sum van items</p>
                    </div>
                    <div className="dashboard-summary-item outline">
                        <i className="fa-solid fa-folder-open fa-xl"></i>
                        <h3>Item</h3>
                        <p>Sum van items</p>
                    </div>
                </div>
            </div>
            <div className="dashboard-currents">
                <div className="dashboard-current outline">
                    <div className="currents-header">
                        <h3>Komende sessies</h3>
                        <a className="shortcut-link" href="./sessions.html">Alles<i className="fa-solid fa-arrow-right-long fa-l"></i></a>
                    </div>
                    <div className="item">
                        <img className="dashboard-img" src={placeholder}/>

                        <div className="item-info">
                            <h5>Titel spel</h5>
                            <p>Locatie</p>
                        </div>

                        <p className="dashboard-participant-count">4/4</p>
                    </div>
                </div>
                <div className="dashboard-current outline">
                    <div className="currents-header">
                        <h3>Populaire spellen</h3>
                        <a className="shortcut-link" href="./catalogue.html">Catalogus<i className="fa-solid fa-arrow-right-long fa-l"></i></a>
                    </div>
                    <div className="item">
                        <img className="dashboard-img" src={placeholder}/>

                        <div className="item-info">
                            <h5>Titel spel</h5>
                            <p>[x]-[x] spelers | [x] min</p>
                        </div>

                        <p className="participants">
                            <i className="fa-solid fa-star fa-2xs"></i>
                            <i className="fa-solid fa-star fa-2xs"></i>
                            <i className="fa-solid fa-star fa-2xs"></i>
                            <i className="fa-solid fa-star fa-2xs"></i>
                            <i className="fa-regular fa-star fa-2xs"></i>
                        </p>
                    </div>
                </div>
            </div>
            <div className="dashboard-actions outline">
                <h2 className="action-title">Snelle acties</h2>
                <div className="actions">
                    <a href="./catalogue.html" className="button">+ Spel toevoegen</a>
                    <a href="./sessions.html" className="button">+ Sessie organiseren</a>
                    <a href="./lending.html" className="button">Spel uitlenen </a>
                    <a href="./wishlist.html" className="button">Verlanglijst bekijken </a>
                </div>
            </div>
        </>
    );
}

export default Home;