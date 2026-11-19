import type { Game } from "../types/Game";
import { baseUrl, errorFromResponse } from "./http";

// A game the way the server sends it (for now: public/games.json).
export type GameResponse = {
    id: number | string;
    title: string;
    publisher: string;
    year: number;
    description: string;
    categories: string[];
    imageUrl: string;
    minPlayers: number;
    maxPlayers: number;
    playingTime: string;
    rating: number;
};

// The one place where the server's shape is translated into ours.
// Every page passes this to useFetch, so no page maps games itself.
export function toGame(raw: GameResponse): Game {
    return {
        id: String(raw.id),
        title: raw.title,
        publisher: raw.publisher,
        year: raw.year,
        description: raw.description,
        categories: raw.categories,
        imageUrl: raw.imageUrl,
        minPlayers: raw.minPlayers,
        maxPlayers: raw.maxPlayers,
        playingTime: raw.playingTime,
        rating: raw.rating,
    };
}

export async function getAll(): Promise<Game[]> {
    const response = await fetch(`${baseUrl}/api/games`);

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: GameResponse[] = await response.json();
    return raw.map(toGame);
}

export async function getById(id: number): Promise<Game> {
    const response = await fetch(`${baseUrl}/api/games/${id}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: GameResponse = await response.json();
    return toGame(raw);
}

export async function create(game: GameResponse): Promise<Game> {
    const response = await fetch(`${baseUrl}/api/games`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(game),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: GameResponse = await response.json();
    return toGame(raw);
}

// The API answers 204 No Content on success, so there is no body to read.
export async function update(game: GameResponse): Promise<void> {
    const response = await fetch(`${baseUrl}/api/games/${game.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(game),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}

export async function deleteGame(id: number): Promise<void> {
    const response = await fetch(`${baseUrl}/api/games/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}