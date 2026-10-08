export type TradeOffer = {
    id: number;
    memberName: string;
    offeredGame: string;
    requestedGame: string;
    direction: "incoming" | "outgoing";
};
