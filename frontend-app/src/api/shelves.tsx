import type { Shelf } from "../types/Shelf";
import { baseUrl, errorFromResponse } from "./http";

type ShelfResponse = {
    id: number;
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

export async function getAll(): Promise<Shelf[]> {
    const response = await fetch(`${baseUrl}/api/shelves`);

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: ShelfResponse[] = await response.json();
    return raw.map(toShelf);
}

export async function getById(id: number): Promise<Shelf> {
    const response = await fetch(`${baseUrl}/api/shelves/${id}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: ShelfResponse = await response.json();
    return toShelf(raw);
}