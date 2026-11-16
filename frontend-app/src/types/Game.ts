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
    rating: number;
};

// A game the way the server sends it (for now: public/games.json).
export type GameResponse = {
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
    rating: number;
};

// The one place where the server's shape is translated into ours.
// Every page passes this to useFetch, so no page maps games itself.
export function toGame(raw: GameResponse): Game {
    return {
        id: String(raw.id),
        title: raw.title,
        publisher: raw.publisher,
        year: raw.year,
        description: raw.description,
        categories: raw.categories,
        imageUrl: raw.imageUrl,
        minPlayers: raw.minPlayers,
        maxPlayers: raw.maxPlayers,
        playingTime: raw.playingTime,
        rating: raw.rating,
    };
}
