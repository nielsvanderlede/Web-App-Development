import type { Wish, WishPriority, WishCondition, WishEdition } from "../types/Wish";
import { apiFetch, errorFromResponse } from "./http";

// No userId: the API links the wish to the logged-in user (from the token).
export type CreateWish = {
    gameId: number;
    priority: WishPriority;
    condition: WishCondition;
    edition: WishEdition;
};

// The wishes of the logged-in user.
export async function getMine(): Promise<Wish[]> {
    const response = await apiFetch(`/api/wishlist`);
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as Wish[];
}

export async function getWishesByUserId(userId: number): Promise<Wish[]> {
    const response = await apiFetch(`/api/users/${userId}/wishlist`);
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as Wish[];
}

export async function create(wish: CreateWish): Promise<Wish> {
    const response = await apiFetch(`/api/wishes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(wish),
    });
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as Wish;
}

export async function remove(id: number): Promise<void> {
    const response = await apiFetch(`/api/wishlist/${id}`, { method: "DELETE" });
    if (!response.ok) throw await errorFromResponse(response);
}
