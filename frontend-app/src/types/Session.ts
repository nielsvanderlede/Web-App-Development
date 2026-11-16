export type SessionStatus = "ACTIVE" | "INACTIVE" | "ARCHIVED";

export type Session = {
    id: string;
    title: string;
    date: string;          // "YYYY-MM-DD"
    time: string;          // "HH:mm" (of "HH:mm:ss")
    location: string;
    room: string;
    participants: string[];
    imageUrl: string;
    minPlayers: number;
    maxPlayers: number;
    organisator: string;
    status: SessionStatus;
};

export type SessionResponse = {
    id: number | string;
    title: string;
    date: string;          // "YYYY-MM-DD"
    time: string;          // "HH:mm" (of "HH:mm:ss")
    location: string;
    room: string;
    participants: string[];
    imageUrl: string;
    minPlayers: number;
    maxPlayers: number;
    organisator: string;
    status: SessionStatus;
};

// The one place where the server's shape is translated into ours.
// Every page passes this to useFetch, so no page maps sessions itself.
export function toSession(raw: SessionResponse): Session {
    return {
        id: String(raw.id),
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