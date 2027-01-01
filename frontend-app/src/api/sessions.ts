import type { Session, SessionStatus } from "../types/Session";
import { apiFetch, errorFromResponse } from "./http";
import type { SignUp } from "../types/SignUp";
import type { SessionData } from "react-router-dom";

// A session the way the server sends it.
// DateOnly and TimeOnly are serialized as strings by System.Text.Json.
type SessionResponse = {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    room: string;
    imageUrl: string;
    hostId: number;
    status: SessionStatus;
    confirmedCount: number;
    signUps: SignUp[];
};

export type CreateSessionData = {
    title: string;
    date: string;
    time: string;
    location: string;
    room: string;
    imageUrl: string;
    capacity: number;
    status: SessionStatus;
};

export type UpdateSessionData = {
    title: string;
    date: string;
    time: string;
    location: string;
    room: string;
    hostId: number;
    imageUrl: string;
    status: SessionStatus;
};

function toRequestBody(data: SessionData) {
    return {
        title: data.title,
        date: data.date,
        time: data.time,
        location: data.location,
        room: data.room,
        hostId: data.hostId,
        imageUrl: data.imageUrl,
        status: data.status,
    };
}
// The one place where the server's shape is translated into ours.
function toSession(raw: SessionResponse): Session {
    return {
        id: raw.id,
        title: raw.title,
        date: raw.date,
        time: raw.time,
        location: raw.location,
        room: raw.room,
        imageUrl: raw.imageUrl,
        hostId: raw.hostId,
        status: raw.status,
        signUps: raw.signUps ?? []
    };
}

export async function getAll(search?: string): Promise<Session[]> {
  const url = search
    ? `/api/sessions?search=${encodeURIComponent(search)}`
    : `/api/sessions`;

  const response = await apiFetch(url);
  if (!response.ok) {
    throw await errorFromResponse(response);
  }
  const raw: SessionResponse[] = await response.json();
  return raw.map(toSession);
}

export async function getById(id: number): Promise<Session> {
    const response = await apiFetch(`/api/sessions/${id}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: SessionResponse = await response.json();
    return toSession(raw);
}

export async function create(session: CreateSessionData): Promise<Session> {
    const response = await apiFetch(`/api/sessions`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(session),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: SessionResponse = await response.json();
    return toSession(raw);
}

export async function update(id: number, data: UpdateSessionData): Promise<Session> {
    const response = await apiFetch(`/api/sessions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRequestBody(data)),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: SessionResponse = await response.json();
    return toSession(raw);
}

// Alleen de host of een commissielid; de API geeft anderen 403.
export async function cancel(id: number): Promise<Session> {
    const response = await apiFetch(`/api/sessions/${id}/cancel`, { method: "POST" });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: SessionResponse = await response.json();
    return toSession(raw);
}
