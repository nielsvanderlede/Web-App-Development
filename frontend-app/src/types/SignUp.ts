export type SignUpStatus = "Waiting" | "Confirmed" | "Cancelled";

export type SignUp = {
    id: number;
    sessionId: number;
    memberId: number;
    gameId: number
    status: SignUpStatus;
    signedUpAt: Date;
    confirmedAt: Date | null;
};