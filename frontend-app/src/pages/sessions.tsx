import { Link } from "react-router-dom";
import "../../public/assets/css/sessions.css";
import "../../public/assets/css/modal.css";
import placeholder from '../../public/assets/images/placeholder.png';
import AddGameForm from "../components/AddGameForm";
import type { AddGameFormField } from "../components/AddGameForm";
import Card, { CardContent, CardImage } from "../components/features/card";

const sessionFields: AddGameFormField[] = [
    { name: "title", label: "Titel", inputType: "text", placeholder: "Naam van de sessie" },
    { name: "date", label: "Datum", inputType: "date" },
    { name: "time", label: "Tijd", inputType: "time" },
    { name: "location", label: "Plaats", inputType: "text", placeholder: "Naam club + zaal" },
    { name: "capacity", label: "Capaciteit", inputType: "number", min: 1, placeholder: "Max aantal spelers" },
];

function Sessions() {
    return (
        <>
            <AddGameForm
                heading="Spelsessies"
                fields={sessionFields}
                buttonLabel="Sessie organiseren"
                submitLabel="Sessie maken"
                onAdd={() => undefined}
            />

            <p className="subtitle">[x] sessies gepland</p>

            <div className="sessions">
                <Link to="/session">
                    <Card hoverable={true} className="session-container">
                        <div className="session-row">
                            <CardImage height={"250px"} src={placeholder} alt="Sessie afbeelding" />
                            <CardContent className="session-content">
                                <div className="session-date">
                                    <p><i className="sessions-icon fa-solid fa-calendar-days"></i>Dag 00 maand</p>
                                    <p><i className="sessions-icon fa-regular fa-clock"></i>hh:mm</p>
                                </div>
                                <div className="session-location">
                                    <p><i className="sessions-icon fa-solid fa-map-pin"></i>Clubhuis De Dobbelaar, Zaal [x]</p>
                                </div>
                                <div className="session-player-size">
                                    <p>[x]/[x] spelers</p>
                                </div>
                            </CardContent>
                        </div>
                    </Card>
                </Link>
                <Link to="/session">
                    <Card hoverable={true} className="session-container">
                        <div className="session-row">
                            <CardImage height={"250px"} src={placeholder} alt="Sessie afbeelding" />
                            <CardContent className="session-content">
                                <div className="session-date">
                                    <p><i className="sessions-icon fa-solid fa-calendar-days"></i>Dag 00 maand</p>
                                    <p><i className="sessions-icon fa-regular fa-clock"></i>hh:mm</p>
                                </div>
                                <div className="session-location">
                                    <p><i className="sessions-icon fa-solid fa-map-pin"></i>Clubhuis De Dobbelaar, Zaal [x]</p>
                                </div>
                                <div className="session-player-size">
                                    <p>[x]/[x] spelers</p>
                                </div>
                            </CardContent>
                        </div>
                    </Card>
                </Link>
            </div>
        </>
    );
}

export default Sessions;
