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
    minPlayers: number;
    maxPlayers: number;
    organizerId: number;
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
    minPlayers: string;
    maxPlayers: string;
    status: SessionStatus;
};

export type UpdateSessionData = {
    id: number;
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

function toRequestBody(data: SessionData) {
    return {
        id: data.id,
        title: data.title,
        date: data.date,
        time: data.time,
        location: data.location,
        room: data.room,
        imageUrl: data.imageUrl,
        minPlayers: data.minPlayers,
        maxPlayers: data.maxPlayers,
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
        minPlayers: raw.minPlayers,
        maxPlayers: raw.maxPlayers,
        organizerId: raw.organizerId,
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

export async function update(id: number, data: SessionData): Promise<Session> {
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