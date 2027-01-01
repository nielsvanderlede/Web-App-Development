import type { Game, GameInput } from "../types/Game";
import { apiFetch, errorFromResponse } from "./http";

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
    averageRating: number | null;
};

// The one place where the server's shape is translated into ours.
// Every page passes this to useFetch, so no page maps games itself.
function toGame(raw: GameResponse): Game {
    return {
        id: Number(raw.id),
        title: raw.title,
        publisher: raw.publisher,
        year: raw.year,
        description: raw.description,
        categories: raw.categories,
        imageUrl: raw.imageUrl,
        minPlayers: raw.minPlayers,
        maxPlayers: raw.maxPlayers,
        playingTime: raw.playingTime,
        averageRating: raw.averageRating,
    };
}

export async function getAll(): Promise<Game[]> {
    const response = await apiFetch(`/api/games`);

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: GameResponse[] = await response.json();
    return raw.map(toGame);
}

export async function getById(id: number): Promise<Game> {
    const response = await apiFetch(`/api/games/${id}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: GameResponse = await response.json();
    return toGame(raw);
}

export async function create(game: GameInput): Promise<Game> {
    const response = await apiFetch(`/api/games`, {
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
export async function update(game: GameInput): Promise<void> {
    const response = await apiFetch(`/api/games/${game.id}`, {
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
    const response = await apiFetch(`/api/games/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}