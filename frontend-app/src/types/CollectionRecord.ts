import type { Condition, Status } from "../features/collection/collectionRecordEnums";
import type { Shelf } from "./Shelf";

export type CollectionRecord = {
    id: number;
    userId: number,
    gameId: number;
    // null = het spel staat niet op een plank.
    shelf: Shelf | null;
    condition: Condition;
    status: Status;
    numberOfPlays: number;
    // null = nog geen beoordeling, anders 1 t/m 5.
    rating: number | null;
    note: string;
}