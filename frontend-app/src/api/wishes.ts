import type { Wish, WishPriority, WishCondition, WishEdition } from "../types/Wish";
import { baseUrl, errorFromResponse } from "./http";

export type CreateWish = {
    userId: number;
    gameId: number;
    priority: WishPriority;
    condition: WishCondition;
    edition: WishEdition;
};

export async function getWishesByUserId(userId: number): Promise<Wish[]> {
    const response = await fetch(`${baseUrl}/api/wishlist/user/${userId}`);
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as Wish[];
}

export async function create(wish: CreateWish): Promise<Wish> {
    const response = await fetch(`${baseUrl}/api/wishlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(wish),
    });
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as Wish;
}
