import type { SignUp, SignUpStatus } from "../types/SignUp";
import { apiFetch, errorFromResponse } from "./http";

type SignUpResponse = {
    id: number;
    sessionId: number;
    memberId: number;
    gameId: number;
    status: SignUpStatus;
    signedUpAt: string;
    confirmedAt: string | null;
};

export type UpdateSignUpData = {
    gameId: number;
    status: SignUpStatus;
};

function toSignUp(raw: SignUpResponse): SignUp {
    return {
        id: raw.id,
        sessionId: raw.sessionId,
        memberId: raw.memberId,
        gameId: raw.gameId,
        status: raw.status,
        signedUpAt: new Date(raw.signedUpAt),
        confirmedAt: raw.confirmedAt ? new Date(raw.confirmedAt) : null,
    };
}

function toUpdateRequestBody(data: UpdateSignUpData) {
    return {
        status: data.status,
        gameId: data.gameId,
    };
}

function toCreateRequestBody(gameId: number) {
    return {
        gameId: gameId
    };
}

export async function getBySessionId(sessionId: number): Promise<SignUp[]> {
    const response = await apiFetch(`/api/sessions/${sessionId}/signups`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: SignUpResponse[] = await response.json();
    return raw.map(toSignUp);
}

export async function getById(sessionId: number, id: number): Promise<SignUp> {
    const response = await apiFetch(`/api/sessions/${sessionId}/signups/${id}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: SignUpResponse = await response.json();
    return toSignUp(raw);
}

// Signs the logged-in user up (the API takes the member from the token).
// The API decides the status: Confirmed while there are spots left, otherwise Waiting.
export async function create(sessionId: number, gameId: number): Promise<SignUp> {
    const response = await apiFetch(`/api/sessions/${sessionId}/signups`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toCreateRequestBody(gameId)),

    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: SignUpResponse = await response.json();
    return toSignUp(raw);
}

export async function update(
    sessionId: number,
    id: number,
    data: UpdateSignUpData
): Promise<SignUp> {
    const response = await apiFetch(`/api/sessions/${sessionId}/signups/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toUpdateRequestBody(data)),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: SignUpResponse = await response.json();
    return toSignUp(raw);
}

export async function remove(sessionId: number, id: number): Promise<void> {
    const response = await apiFetch(`/api/sessions/${sessionId}/signups/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}