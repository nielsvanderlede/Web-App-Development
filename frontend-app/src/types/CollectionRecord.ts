import type { Condition, Status } from "../features/collection/collectionRecordEnums";

export type CollectionRecord = {
    id: number;
    gameId: number;
    shelfId: number;
    condition: Condition;
    status: Status;
    numberOfPlays: number;
    note: string;
}