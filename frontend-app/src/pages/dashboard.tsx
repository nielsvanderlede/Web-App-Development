import "../../public/assets/css/dashboard.css";
import placeholder from '../../public/assets/images/placeholder.png'; // Tell webpack this JS file uses this image
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/features/card";
import Button from "../components/Button";

function Home() {
    return (
        <>
            <header>
                <h1 className="header-text">Dashboard</h1>
                <p className="header-text">Welkom terug, [voornaam] - hier is het overzicht</p>
            </header>
            <div className="dashboard-summary">
                <div className="dashboard-summary-row">
                    <Card hoverable={true} className="dashboard-summary-item">
                        <CardHeader>
                            <i className="fa-solid fa-folder-open fa-xl"></i>
                            <CardTitle>Item</CardTitle>
                            <CardDescription>Sum van items</CardDescription>
                        </CardHeader>
                    </Card>
                    <Card hoverable={true} className="dashboard-summary-item">
                        <CardHeader>
                            <i className="fa-solid fa-folder-open fa-xl"></i>
                            <CardTitle>Item</CardTitle>
                            <CardDescription>Sum van items</CardDescription>
                        </CardHeader>
                    </Card>
                </div>
                <div className="dashboard-summary-row">
                    <Card hoverable={true} className="dashboard-summary-item">
                        <CardHeader>
                            <i className="fa-solid fa-folder-open fa-xl"></i>
                            <CardTitle>Item</CardTitle>
                            <CardDescription>Sum van items</CardDescription>
                        </CardHeader>
                    </Card>
                    <Card hoverable={true} className="dashboard-summary-item">
                        <CardHeader>
                            <i className="fa-solid fa-folder-open fa-xl"></i>
                            <CardTitle>Item</CardTitle>
                            <CardDescription>Sum van items</CardDescription>
                        </CardHeader>
                    </Card>
                </div>
            </div>
            <div className="dashboard-currents">
                <Card hoverable={true} className="dashboard-current">
                    <div className="currents-header">
                        <CardTitle>Komende sessies</CardTitle>
                        <a className="shortcut-link" href="./sessions">Alles<i className="fa-solid fa-arrow-right-long fa-l"></i></a>
                    </div>
                    <CardContent>
                        <div className="item">
                            <img className="dashboard-img" src={placeholder} alt="Boardgame Box" />

                            <div className="item-info">
                                <h5>Titel spel</h5>
                                <p>Locatie</p>
                            </div>

                            <p className="dashboard-participant-count">4/4</p>
                        </div>
                    </CardContent>
                </Card>

                <Card hoverable={true} className="dashboard-current">
                    <div className="currents-header">
                        <CardTitle>Populaire spellen</CardTitle>
                        <a className="shortcut-link" href="./catalogue">Catalogus<i className="fa-solid fa-arrow-right-long fa-l"></i></a>
                    </div>
                    <CardContent>
                        <div className="item">
                            <img className="dashboard-img" src={placeholder} alt="Boardgame Box" />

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
                    </CardContent>
                </Card>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle as="h2">Snelle acties</CardTitle>
                </CardHeader>
                <CardContent>
                   <div className="actions">
                    <Button text="+ Spel toevoegen" navigateTo="/catalogue" size="lg"/>
                    <Button text="+ Sessie organiseren" navigateTo="/sessions" size="lg"/>
                    <Button text="Spel uitlenen" navigateTo="/lending" size="lg"/>
                    <Button text="Verlanglijst bekijken" navigateTo="/wishlist" size="lg"/>
                  </div>
                </CardContent>
            </Card>
        </>
    );
}

export default Home;