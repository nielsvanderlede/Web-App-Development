import type { SignUp } from "./SignUp";

export type SessionStatus = "ACTIVE" | "INACTIVE" | "ARCHIVED";

export type Session = {
    id: string;
    title: string;
    date: string;
    time: string;
    location: string;
    room: string;
    imageUrl: string;
    capacity: number;
    hostId: number;
    status: SessionStatus;
    signUps: SignUp[];
};