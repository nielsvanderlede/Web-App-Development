import { baseUrl, errorFromResponse } from "./http";

export type Wish = {
    id: number;
    gameId: number;
    title: string;
    imageUrl: string;
    priority: "high" | "normal" | "low";
    condition: string;
    edition: string;
    offers: number;
};

export type CreateWish = {
    userId: number;
    gameId: number;
    priority: string;
    condition: string;
    edition: string;
};

export async function getAll(userId: number): Promise<Wish[]> {
    const response = await fetch(`${baseUrl}/api/wishes?userId=${userId}`);
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as Wish[];
}

export async function create(wish: CreateWish): Promise<Wish> {
    const response = await fetch(`${baseUrl}/api/wishes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(wish),
    });
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as Wish;
}
