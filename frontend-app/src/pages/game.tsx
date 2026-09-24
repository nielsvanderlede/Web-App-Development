export default function Game() {
    return (
        <>
            <head>
                <link rel="stylesheet" href="../../../assets/css/game.css" />
            </head>

            <body>
                <div className="body-container">
                    <h1>Spelnaam</h1>
                    <div className="game-information">
                        <img src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.oD4XDWvYQ4xiIuehCuNlBwHaGJ%3Fr%3D0%26pid%3DApi&f=1&ipt=88e296e4ed09acee75f52b6f4044036d1478177722e855c9ffc00416eaa153bc&ipo=images" alt="Boardgame Box" />
                            <div className="data-and-buttons">
                                <table>
                                    <tr>
                                        <td className="dark-row"><b>Uitgever</b></td>
                                        <td className="dark-row">Uitgever</td>
                                    </tr>
                                    <tr>
                                        <td className="light-row"><b>Jaar</b></td>
                                        <td className="light-row">Jaar</td>
                                    </tr>
                                    <tr>
                                        <td className="dark-row"><b>Categorie</b></td>
                                        <td className="dark-row">Categorie</td>
                                    </tr>
                                    <tr>
                                        <td className="light-row"><b>Aantal Spelers</b></td>
                                        <td className="light-row">Aantal Spelers</td>
                                    </tr>
                                    <tr>
                                        <td className="dark-row"><b>Tijdsduur</b></td>
                                        <td className="dark-row">Tijdsduur</td>
                                    </tr>
                                </table>
                                <button>Toevoegen aan collectie</button>
                                <button>Toevoegen aan verlanglijst</button>
                            </div>
                    </div>

                    <table className="owners">
                        <tr><th>Wie heeft dit spel?</th><th></th><th></th></tr>
                        <tr>
                            <td className="dark-row"><b>Eigenaar</b></td>
                            <td className="dark-row"><button>Lenen</button></td>
                            <td className="dark-row"><button>Ruilen</button></td>
                        </tr>
                        <tr>
                            <td className="light-row"><b>Eigenaar</b></td>
                            <td className="light-row"><button>Lenen</button></td>
                            <td className="light-row"><button>Ruilen</button></td>
                        </tr>
                    </table>
                </div>
            </body>
        </>
    );
}