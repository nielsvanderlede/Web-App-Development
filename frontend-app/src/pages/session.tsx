import { Link } from "react-router-dom";
import "../../public/assets/css/session.css";
import placeholder from '../../public/assets/images/placeholder.png';
import Card, { CardContent, CardHeader, CardTitle } from "../components/features/card";

function Session() {
    return (
        <>
            <header>
                <Link to="/sessions"><i className="session-icon fa-solid fa-arrow-left-long fa-xl"></i>Terug naar sessies</Link>
            </header>
            <div className="session-info-container">
                <div className="session-col-1">
                    <Card className="content-box">
                        <CardContent style={{ padding: 0 }}>
                            <div className="session-info">
                                <div className="session-img">
                                    <img src={placeholder} alt="Sessie afbeelding" />
                                </div>
                                <div className="session-info-content" id="session-info">
                                    <table className="session-info-table">
                                        <tbody>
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
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="content-box">
                        <CardHeader>
                            <CardTitle as="h3">Deelnemers ([x]/[x])</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="participants">
                                <p className="participant">
                                    <i className="session-icon fa-solid fa-circle-user fa-xl"></i>
                                    <span className="participant-info">
                                        <span>Voornaam Achternaam</span>
                                        <span className="yellow-badge">Organisator</span>
                                    </span>
                                </p>
                                <p className="participant"><i className="session-icon fa-solid fa-circle-user fa-xl"></i> Voornaam Achternaam</p>
                                <p className="participant"><i className="session-icon fa-solid fa-circle-user fa-xl"></i> Voornaam Achternaam</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <div className="session-col-2">
                    <Card className="content-box">
                        <CardHeader>
                            <CardTitle as="h3">Schrijf je in!</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <label htmlFor="modal-toggle" className="button">
                                Inschrijven
                            </label>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

export default Session;
