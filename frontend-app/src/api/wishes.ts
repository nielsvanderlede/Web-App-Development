import { baseUrl, errorFromResponse } from "./http";

export enum WishPriority {
    High = 0,
    Normal = 1,
    Low = 2,
}

export enum WishCondition {
    New = 0,
    LikeNew = 1,
    Poor = 2,
    Any = 3,
}

export enum WishEdition {
    Dutch = 0,
    English = 1,
    Any = 2,
}

export type Wish = {
    id: number;
    gameId: number;
    title: string;
    imageUrl: string;
    priority: WishPriority;
    condition: WishCondition;
    edition: WishEdition;
};

export type CreateWish = {
    userId: number;
    gameId: number;
    priority: WishPriority;
    condition: WishCondition;
    edition: WishEdition;
};

export async function getWishesByUserId(userId: number): Promise<Wish[]> {
    const response = await fetch(`${baseUrl}/api/wishes/user/${userId}`);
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
