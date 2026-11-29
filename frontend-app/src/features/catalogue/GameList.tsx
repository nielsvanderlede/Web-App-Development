import type { Game } from "../../types/Game";
import GameCard from "./GameCard";

interface GameListProps {
    filteredGames: Game[];
    handleRedirect?: (id: string) => void;
}

export default function GameList({ filteredGames, handleRedirect }: GameListProps) {
    return (
        <>
            {filteredGames.map((game) => (
                <GameCard key={game.id} game={game} handleRedirect={handleRedirect} />
            ))}
        </>
    );
}