import type { Shelf } from "../types/Shelf";
import { baseUrl, errorFromResponse } from "./http";

type ShelfResponse = {
    id: number;
    title: string;
    imageUrl: string;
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

export async function getShelvesByUserId(userId: number): Promise<Shelf[]> {
    const response = await fetch(`${baseUrl}/api/shelves/user/${userId}`);
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as Shelf[];
}

export async function create(data: ShelfData): Promise<Shelf> {
    const response = await fetch(`${baseUrl}/api/shelves`, {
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
    const response = await fetch(`${baseUrl}/api/shelves/${id}`, {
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
    const response = await fetch(`${baseUrl}/api/shelves/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}