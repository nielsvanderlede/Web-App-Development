import type { Session } from "../types/Session";
import { baseUrl, errorFromResponse } from "./http";

export type SessionStatus = "ACTIVE" | "INACTIVE" | "ARCHIVED";

// A session the way the server sends it.
// DateOnly and TimeOnly are serialized as strings by System.Text.Json.
export type SessionResponse = {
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

export type CreateSessionData = {
    title: string;
    date: string;
    time: string;
    location: string;
    room: string;
    participants: string[];
    imageUrl: string;
    minPlayers: string;
    maxPlayers: string;
    organisator: string;
    status: SessionStatus;
};

// The one place where the server's shape is translated into ours.
export function toSession(raw: SessionResponse): Session {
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
    ? `${baseUrl}/api/sessions?search=${encodeURIComponent(search)}`
    : `${baseUrl}/api/sessions`;

  const response = await fetch(url);
  if (!response.ok) {
    throw await errorFromResponse(response);
  }
  const raw: SessionResponse[] = await response.json();
  return raw.map(toSession);
}

export async function getById(id: number): Promise<Session> {
    const response = await fetch(`${baseUrl}/api/sessions/${id}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: SessionResponse = await response.json();
    return toSession(raw);
}

export async function create(session: CreateSessionData): Promise<Session> {
    const response = await fetch(`${baseUrl}/api/sessions`, {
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