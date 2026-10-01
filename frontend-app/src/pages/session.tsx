import "../../public/assets/css/session.css";
import placeholder from '../../public/assets/images/placeholder.png';

function Session() {
    return (
        <>
            <header>
                <a href="./sessions"><i className="session-icon session-icon fa-solid fa-arrow-left-long fa-xl"></i>Terug naar sessies</a>
            </header>
            <div className="session-info-container">
                <div className="session-col-1">
                    <div className="content-box">
                        <div className="session-info">
                            <div className="session-img">
                                <img src={placeholder}/>
                            </div>
                            <div className="session-info-content" id="session-info">
                                <table className="session-info-table">
                                    <tr className="session-info-table-row">
                                        <th>Datum</th>
                                        <th>Tijd</th>
                                    </tr>
                                    <tr className="session-info-table-row">
                                        <td>dag [x] maand jaar</td>
                                        <td>[hh:mm]</td>
                                    </tr>

                                    <tr className="session-info-table-row" id="table-row">
                                        <th>Locatie</th>
                                        <th>Organisator</th>
                                    </tr>
                                    <tr className="session-info-table-row">
                                        <td>Clubhuis De Dobbelaar, Zaal [x]</td>
                                        <td>Voornaam achternaam</td>
                                    </tr>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div className="content-box">
                        <div className="session-content">
                            <h3>Deelnemers ([x]/[x])</h3>
                            <div className="participants">
                                <p className="participant">
                                    <i className="session-icon session-icon fa-solid fa-circle-user fa-xl"></i>
                                    <span className="participant-info">
                                        <span>Voornaam Achternaam</span>
                                        <span className="yellow-badge">Organisator</span>
                                    </span>
                                </p>
                                <p className="participant"><i className="session-icon fa-solid fa-circle-user fa-xl"></i> Voornaam Achternaam</p>
                                <p className="participant"><i className="session-icon fa-solid fa-circle-user fa-xl"></i> Voornaam Achternaam</p>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="session-col-2">
                    <div className="content-box">
                        <div className="session-content">
                            <h3>Schrijf je in!</h3>
                            <label htmlFor="modal-toggle" className="button">
                                Inschrijven
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )};


export default Session;
