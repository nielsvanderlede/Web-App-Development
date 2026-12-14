type SummaryKey = "catalog" | "owned" | "available" | "sessions";

export interface DashboardSummary {
    id: number;
    key: SummaryKey;
    icon: string;
    description: string;
}

export type SummaryCounts = Record<SummaryKey, number | undefined>;

export type UpcomingSession = {
    id: number;
    gameTitle: string;
    location: string;
    imageUrl: string;
    participants: number;
    maxParticipants: number;
};

export type SessionSignUps = {
    id: number;
    sessionId: number;
    memberId: number;
    status: string;
    participants: number;
    maxParticipants: number;
};

export type PopularGame = {
    id: number;
    title: string;
    imageUrl: string;
    players: string;
    duration: string;
    rating: number;
};

export type QuickAction = {
    text: string;
    navigateTo: string;
};
