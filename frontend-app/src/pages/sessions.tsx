import "../../public/assets/css/sessions.css";
import placeholder from '../../public/assets/images/placeholder.png';

function Sessions() {
    return (
        <>
            <div className="body-container">
                <header className="body-header">
                    <h1>Spelsessies</h1>
                    <input type="checkbox" id="modal-toggle"/>

                    <label htmlFor="modal-toggle" className="button">
                        Sessie organiseren
                    </label>
                    <div className="modal">
                        <div className="modal-content">
                            <h2>Sessie organiseren</h2>
                            <label htmlFor="modal-toggle" className="close"><i className="fa-solid fa-xmark"></i></label>
                                <form action="/" className="session-form">
                                    <div className="form-group">
                                        <label htmlFor="title">Titel</label>
                                        <input type="text" id="title" name="title" placeholder="Naam van de sessie"/>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="date">Datum</label>
                                            <input type="date" id="date" name="date"/>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="time">Tijd</label>
                                            <input type="time" id="time" name="time"/>
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="location">Plaats</label>
                                            <input type="text" id="location" name="location" placeholder="Naam club + zaal"/>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="capacity">Capaciteit</label>
                                            <input type="number" id="capacity" name="capacity" min="1" placeholder="Max aantal spelers"/>
                                        </div>
                                    </div>

                                    <input type="submit" value="Sessie maken" className="submit-button"/>
                                </form>
                        </div>
                    </div>
                </header>

                <p className="subtitle">[x] sessies gepland</p>

                <div className="sessions">
                    <a href="./session.html">
                        <div className="session-container">
                            <div className="session-row">
                                <img className="session-img" src={placeholder}/>
                                <div className="session-content">
                                    <div className="session-date">
                                        <p><i className="fa-solid fa-calendar-days"></i>Dag 00 maand</p>
                                        <p><i className="fa-regular fa-clock"></i>hh:mm</p>
                                    </div>
                                    <div className="session-location">
                                        <p><i className="fa-solid fa-map-pin"></i>Clubhuis De Dobbelaar, Zaal [x]</p>
                                    </div>
                                    <div className="session-player-size">
                                        <p>[x]/[x] spelers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </a>
                    <a href="./session.html">
                        <div className="session-container">
                            <div className="session-row">
                                <img className="session-img" src={placeholder}/>
                                <div className="session-content">
                                    <div className="session-date">
                                        <p><i className="fa-solid fa-calendar-days"></i>Dag 00 maand</p>
                                        <p><i className="fa-regular fa-clock"></i>hh:mm</p>
                                    </div>
                                    <div className="session-location">
                                        <p><i className="fa-solid fa-map-pin"></i>Clubhuis De Dobbelaar, Zaal [x]</p>
                                    </div>
                                    <div className="session-player-size">
                                        <p>[x]/[x] spelers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </>
    )};


export default Sessions;
