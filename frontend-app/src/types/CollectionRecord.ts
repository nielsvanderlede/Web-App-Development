import type { Condition, Status } from "../features/collection/collectionRecordEnums";
import type { Shelf } from "./Shelf";

export type CollectionRecord = {
    id: number;
    userId: number,
    gameId: number;
    shelf: Shelf;
    condition: Condition;
    status: Status;
    numberOfPlays: number;
    note: string;
}