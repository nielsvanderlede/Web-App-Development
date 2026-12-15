export enum WishPriority {
    High = "High",
    Normal = "Normal",
    Low = "Low",
}

export enum WishCondition {
    New = "New",
    LikeNew = "LikeNew",
    Poor = "Poor",
    Any = "Any",
}

export enum WishEdition {
    Dutch = "Dutch",
    English = "English",
    Any = "Any",
}

export type Wish = {
    id: number;
    gameId: number;
    title: string;
    imageUrl: string;
    priority: WishPriority;
    condition: WishCondition;
    edition: WishEdition;
    isOpen: boolean;
    openOfferCount: number;
};
