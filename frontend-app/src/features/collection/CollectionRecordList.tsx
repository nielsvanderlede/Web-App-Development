import type { CollectionRecord } from "../../types/CollectionRecord";
import type { Game } from "../../types/Game";
import CollectionRecordCard from "./CollectionRecordCard";

interface CollectionRecordListProps {
    filteredCollectionRecords: CollectionRecord[];
    filteredGames: Game[];
    handleRedirect?: (id: string) => void;
}

export default function CollectionRecordList({ filteredCollectionRecords, filteredGames, handleRedirect }: CollectionRecordListProps) {
    return (
        <>
            {filteredCollectionRecords.map((collectionRecord) => (
                <CollectionRecordCard key={collectionRecord.id}
                    collectionRecord={collectionRecord}
                    game={filteredGames.filter((game) => game.id == collectionRecord.gameId)[0]} handleRedirect={handleRedirect} />
            ))}
        </>
    );
}