import type { Shelf } from "../types/Shelf";
import { baseUrl, errorFromResponse } from "./http";

export async function getAll(): Promise<Shelf[]> {
    const response = await fetch(`${baseUrl}/api/categories`);

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    return response.json();
}