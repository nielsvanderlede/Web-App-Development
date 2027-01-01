import type { Condition, Status } from "../features/collection/collectionRecordEnums";
import type { CollectionRecord } from "../types/CollectionRecord";
import type { Shelf } from "../types/Shelf";
import { apiFetch, errorFromResponse } from "./http";

// A collectionRecord the way the server sends it.
export type CollectionRecordResponse = {
    id: number
    userId: number
    gameId: number
    shelf: Shelf | null
    condition: Condition
    status: Status
    numberOfPlays: number
    rating: number | null
    note: string
};

export type CreateCollectionRecordData = {
    userId: number
    gameId: number
    shelfId: number
    condition: Condition
    status: Status
    numberOfPlays: number
    note: string
}

// The server replaces all three fields, so always send the current rating and note along.
export type UpdateCollectionRecordData = {
    status: Status
    rating: number | null
    note: string
}

// The one place where the server's shape is translated into ours.
// Every page passes this to useFetch, so no page maps collectionRecords itself.
export function toCollectionRecord(raw: CollectionRecordResponse): CollectionRecord {
    return {
        id: raw.id,
        userId: raw.userId,
        gameId: raw.gameId,
        shelf: raw.shelf,
        condition: raw.condition,
        status: raw.status,
        numberOfPlays: raw.numberOfPlays,
        rating: raw.rating,
        note: raw.note
    };
}

export async function getById(id: number): Promise<CollectionRecord> {
    const response = await apiFetch(`/api/collectionrecords/${id}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: CollectionRecordResponse = await response.json();
    return toCollectionRecord(raw);
}

// The CollectionRecods of the logged-in user.
export async function getMine(): Promise<CollectionRecord[]> {
    const response = await apiFetch(`/api/collectionrecords/me`);
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as CollectionRecord[];
}

// The owner is the logged-in user (from the token); a new record always starts as not played.
export async function create(collectionRecord: CreateCollectionRecordData): Promise<CollectionRecord> {
    const response = await apiFetch(`/api/collection`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(collectionRecord),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: CollectionRecordResponse = await response.json();
    return toCollectionRecord(raw);
}

export async function update(id:number, collectionRecord: UpdateCollectionRecordData): Promise<CollectionRecord> {
    const response = await apiFetch(`/api/collection/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(collectionRecord),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }

    const raw: CollectionRecordResponse = await response.json();
    return toCollectionRecord(raw);
}

// The API answers 204 No Content on success, so there is no body to read.
export async function deleteCollectionRecord(id: number): Promise<void> {
    const response = await apiFetch(`/api/collection/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}