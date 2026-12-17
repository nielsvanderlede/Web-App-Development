import type { Box, BoxCondition } from "../types/Box";
import { apiFetch, errorFromResponse } from "./http";

// A box on the lending list the way the server sends it (GET /api/collectionrecords/lending).
type BoxResponse = {
    id: number;
    game: {
        id: number;
        title: string;
        imageUrl: string;
    };
    owner: {
        id: number;
        name: string;
    };
    condition: BoxCondition;
    note: string;
};

// No owner: the server takes the owner from the token.
// gameId/shelfId 0 and condition null mean "not chosen"; the server answers with a field error.
export type CreateBoxData = {
    gameId: number;
    shelfId: number;
    condition: BoxCondition | null;
    note: string;
};

// The one place where the server's shape is translated into ours.
function toBox(raw: BoxResponse): Box {
    return {
        id: raw.id,
        game: {
            id: raw.game.id,
            title: raw.game.title,
            imageUrl: raw.game.imageUrl,
        },
        owner: {
            id: raw.owner.id,
            name: raw.owner.name,
        },
        condition: raw.condition,
        note: raw.note,
        // TODO(#116): the API does not say yet whether a box is lent out; that comes with starting a loan (#116).
        // Read the field from the response here then (e.g. raw.isAvailable). Until then every box is available.
        isAvailable: true,
    };
}

export async function getAll(): Promise<Box[]> {
    const response = await apiFetch(`/api/collectionrecords/lending`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: BoxResponse[] = await response.json();
    return raw.map(toBox);
}

export async function create(box: CreateBoxData): Promise<Box> {
    const response = await apiFetch(`/api/collectionrecords/lending`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(box),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: BoxResponse = await response.json();
    return toBox(raw);
}

// Ask to borrow a box. The requester is the logged-in user (from the token).
// A 400 means e.g. "you already have an open request for this box".
export async function requestLoan(boxId: number): Promise<void> {
    const response = await apiFetch(`/api/boxes/${boxId}/requests`, {
        method: "POST",
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}
