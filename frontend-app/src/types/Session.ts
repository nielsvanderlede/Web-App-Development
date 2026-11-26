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
