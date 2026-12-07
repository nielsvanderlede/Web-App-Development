import type { CollectionRecord } from "../types/CollectionRecord";
import type { Shelf } from "../types/Shelf";
import { toCollectionRecord, type CollectionRecordResponse } from "./collectionRecords";
import { apiFetch, errorFromResponse } from "./http";
export const baseUrl = import.meta.env.VITE_API_URL;

type ShelfResponse = {
    id: number;
    title: string;
    imageUrl: string;
    collectionRecords: CollectionRecordResponse[];
};

export type ShelfData = {
    title: string;
    imageUrl: string;
};

function toShelf(raw: ShelfResponse): Shelf {
    return {
        id: raw.id,
        title: raw.title,
        imageUrl: raw.imageUrl
    };
}

function toRequestBody(data: ShelfData) {
    return {
        title: data.title,
        imageUrl: data.imageUrl,
    };
}

export async function getAll(): Promise<Shelf[]> {
    const response = await apiFetch(`/api/shelves`);

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: ShelfResponse[] = await response.json();
    return raw.map(toShelf);
}

export async function getById(id: number): Promise<Shelf> {
    const response = await apiFetch(`/api/shelves/${id}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: ShelfResponse = await response.json();
    return toShelf(raw);
}

// The wishes of the logged-in user.
export async function getMine(): Promise<Shelf[]> {
    const response = await apiFetch(`/api/shelves/me`);
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as Shelf[];
}

export async function create(data: ShelfData): Promise<Shelf> {
    const response = await apiFetch(`/api/shelves`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRequestBody(data)),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: ShelfResponse = await response.json();
    return toShelf(raw);
}

export async function update(id: number, data: ShelfData): Promise<Shelf> {
    const response = await apiFetch(`/api/shelves/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRequestBody(data)),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: ShelfResponse = await response.json();
    return toShelf(raw);
}

export async function remove(id: number): Promise<void> {
    const response = await apiFetch(`/api/shelves/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}

export async function getCollectionRecords(id: number): Promise<CollectionRecord[]> {
    const response = await apiFetch(`/api/shelves/${id}/collection_records`);

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: CollectionRecordResponse[] = await response.json();
    return raw.map(toCollectionRecord);
}