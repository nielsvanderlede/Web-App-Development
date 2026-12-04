import type { Session, SessionStatus } from "../types/Session";
import { apiFetch, errorFromResponse } from "./http";

// A session the way the server sends it.
// DateOnly and TimeOnly are serialized as strings by System.Text.Json.
type SessionResponse = {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    room: string;
    participants: string[];
    imageUrl: string;
    minPlayers: number;
    maxPlayers: number;
    organisator: string;
    status: SessionStatus;
};

// No organisator or participants: the API fills both with the logged-in user (from the token).
export type CreateSessionData = {
    title: string;
    date: string;
    time: string;
    location: string;
    room: string;
    imageUrl: string;
    minPlayers: string;
    maxPlayers: string;
    status: SessionStatus;
};

// The one place where the server's shape is translated into ours.
function toSession(raw: SessionResponse): Session {
    return {
        id: raw.id,
        title: raw.title,
        date: raw.date,
        time: raw.time,
        location: raw.location,
        room: raw.room,
        participants: raw.participants,
        imageUrl: raw.imageUrl,
        minPlayers: raw.minPlayers,
        maxPlayers: raw.maxPlayers,
        organisator: raw.organisator,
        status: raw.status,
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