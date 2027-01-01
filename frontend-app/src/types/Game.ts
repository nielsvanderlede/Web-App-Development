// A game the way the app uses it.
export type Game = {
    id: number | string;
    title: string;
    publisher: string;
    year: number;
    description: string;
    categories: string[];
    imageUrl: string;
    minPlayers: number;
    maxPlayers: number;
    playingTime: string;
    // Gemiddelde van de beoordelingen op de collectie-records, berekend door de API; null = nog geen beoordeling.
    averageRating: number | null;
};

// A game the way we send it: the average is not ours to fill in.
export type GameInput = Omit<Game, "averageRating">;
