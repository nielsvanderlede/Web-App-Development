// A game the way the app uses it.
export type Game = {
    id: string;
    title: string;
    publisher: string;
    year: number;
    description: string;
    categories: string[];
    imageUrl: string;
    minPlayers: number;
    maxPlayers: number;
    playingTime: string;
    rating: number;
};
