import { useNavigate, useParams } from "react-router-dom";
import "../catalogue/GameDetail.css";
import { useFetch } from "../../hooks/useFetch";
import { type Game } from "../../types/Game";
import * as gamesApi from "../../api/games";
import * as collectionRecordsApi from "../../api/collectionRecords";
import { type CollectionRecord } from "../../types/CollectionRecord";
import styles from "../../components/AddGameForm.module.css";
import { useState, type ChangeEvent, useEffect } from "react";
import type { UpdateCollectionRecordData } from "../../api/collectionRecords";
import { errorMessage } from "../../api/http";

export default function CollectionRecordPage() {
    const { id } = useParams();

    const { data: collectionRecord, loading: collectionRecordLoading, error: collectionRecordError, setData: setCollectionRecord } = useFetch<CollectionRecord>(() => collectionRecordsApi.getById(Number(id)), []);
    const { data: game, loading: gameLoading, error: gameError } = useFetch<Game>(collectionRecord == null ? () => { } : () => gamesApi.getById(collectionRecord.gameId), [collectionRecord]);

    const [saveError, setSaveError] = useState<string | null>(null);
    const [newNote, setNewNote] = useState(collectionRecord?.note ?? "");

    useEffect(() => {
        if (collectionRecord) {
            setNewNote(collectionRecord.note ?? "");
        }
    }, [collectionRecord]);

    const navigate = useNavigate();

    if (collectionRecordLoading || gameLoading) {
        return <p>Spel laden...</p>
    }

    if (collectionRecordError || !collectionRecord) {
        return <p>{collectionRecordError ?? "Spel niet gevonden"}</p>
    }

    if (gameError || !game) {
        return <p>{gameError ?? "Spel niet gevonden."}</p>;
    }

    async function handleSubmit(event: ChangeEvent) {
        event.preventDefault();

        const collectionRecordData: UpdateCollectionRecordData = {
            userId: collectionRecord!.userId,
            gameId: collectionRecord!.gameId,
            shelfId: collectionRecord!.shelf.id,
            condition: collectionRecord!.condition,
            status: collectionRecord!.status,
            numberOfPlays: collectionRecord!.numberOfPlays,
            note: newNote
        };

        try {
            collectionRecordsApi.update(collectionRecord!.id, collectionRecordData)
            setCollectionRecord({ ...collectionRecord!, note: newNote });
            setSaveError(null);
        } catch (err) {
            setSaveError(errorMessage(err, "De notitie kon niet worden opgeslagen"));
        }
    }

    async function deleteCollectionRecord() {
        await collectionRecordsApi.deleteCollectionRecord(Number(id));
        navigate(`/shelf/${collectionRecord?.shelf.id}`)
    }

    return (
        <>
            <h1 className="game-name">{game.title}</h1>
            <div className="game-information">
                <img className="game-image" src={game.imageUrl} alt="Boardgame Box" />
                <div className="data-and-buttons">
                    <table className="game-table">
                        <tr className="game-table-row">
                            <td className="dark-row"><b>Uitgever</b></td>
                            <td className="dark-row">{game.publisher}</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="light-row"><b>Jaar</b></td>
                            <td className="light-row">{game.year}</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="dark-row"><b>Categorie</b></td>
                            <td className="dark-row">{game.categories.join(", ")}</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="light-row"><b>Aantal Spelers</b></td>
                            <td className="light-row">{game.minPlayers} - {game.maxPlayers}</td>
                        </tr>
                        <tr className="game-table-row">
                            <td className="dark-row"><b>Tijdsduur</b></td>
                            <td className="dark-row">{game.playingTime}</td>
                        </tr>
                    </table>

                    <form className={styles.form} onSubmit={handleSubmit}>
                        <label>
                            Notitie
                            <input type="text" value={newNote} onChange={(event) => setNewNote(event.target.value)} />
                        </label>

                        <button className={styles.primaryButton} type="submit">Notitie aanpassen</button>
                    </form>

                    {saveError && <p>{saveError}</p>}

                    <button className={styles.primaryButton} type="button">Uitlenen</button>
                    <button className={styles.primaryButton} type="button" onClick={deleteCollectionRecord}>Verwijderen uit verzameling</button>
                </div>
            </div>
        </>
    );
 }