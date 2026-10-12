import "../../public/assets/css/sessions.css";
import "../../public/assets/css/modal.css";
import placeholder from '../../public/assets/images/placeholder.png';
import { Input } from "../components/Input/Input";
import Button from "../components/Button";
import { useState } from "react";
function Sessions() {
    const [toggle, SetToggle] = useState<boolean>(false);
    return (
        <>
            <header className="body-header">
                <h1>Spelsessies</h1>
                <Button onClick={() => SetToggle(true)} text="Sessie organiseren" size="lg" />
                {toggle && (
                <div className="modal">
                    <div className="modal-content">
                        <h2>Sessie organiseren</h2>
                        <label onClick={() => SetToggle(false)} className="close"><i className="fa-solid fa-xmark"></i></label>
                        <form action="" className="session-form">
                            <div className="form-group">
                                <label htmlFor="title">Titel</label>
                                <Input type="text" id="title" name="title" placeholder="Naam van de sessie" required />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="date">Datum</label>
                                    <Input type="date" id="date" name="date" required/>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="time">Tijd</label>
                                    <Input type="time" id="time" name="time" required/>
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="location">Plaats</label>
                                    <Input type="text" id="location" name="location" placeholder="Naam club + zaal" required/>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="capacity">Capaciteit</label>
                                        <Input type="number" id="capacity" name="capacity" min={1} placeholder="Max aantal spelers" required/>
                                </div>
                            </div>
                                <Input className="button button-md" type="submit" id="title" name="title" value="Sessie maken" />
                        </form>
                    </div>
                </div>
                )}
            </header>

            <p className="subtitle">[x] sessies gepland</p>

            <div className="sessions">
                <a href="./session">
                    <div className="session-container">
                        <div className="session-row">
                            <img className="session-img" src={placeholder}/>
                            <div className="session-content">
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
                                    <p><i className="sessions-icon fa-solid fa-calendar-days"></i>Dag 00 maand</p>
                                    <p><i className="sessions-icon fa-regular fa-clock"></i>hh:mm</p>
                                </div>
                                <div className="session-location">
                                    <p><i className="sessions-icon fa-solid fa-map-pin"></i>Clubhuis De Dobbelaar, Zaal [x]</p>
                                </div>
                                <div className="session-player-size">
                                    <p>[x]/[x] spelers</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </a>
            </div>
        </>
    )};


export default Sessions;
