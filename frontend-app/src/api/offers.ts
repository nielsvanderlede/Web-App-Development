import { baseUrl, errorFromResponse } from "./http";

export type Offer = {
    id: number;
    wishId: number;
    makerId: number;
    requestedGameId: number;
    offeredOn: string;
    status: "Open" | "Accepted" | "Rejected" | "Cancelled";
};

export async function create(wishId: number, makerId: number, requestedGameId: number): Promise<Offer> {
    const response = await fetch(`${baseUrl}/api/wishlist/${wishId}/offers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ makerId, requestedGameId }),
    });
    if (!response.ok) throw await errorFromResponse(response);
    return await response.json() as Offer;
}
