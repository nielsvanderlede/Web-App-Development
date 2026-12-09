import Card, { CardImage, CardHeader, CardTitle, CardDescription, CardContent } from "../../components/card";
import type { Game } from "../../types/Game";

interface GameCardProps {
    game: Game;
    handleRedirect?: (id: string) => void;
}

export default function GameCard({ game, handleRedirect }: GameCardProps) {
    return (
        <Card hoverable={true} onClick={() => handleRedirect?.(String(game.id))}>
            <CardImage
                src={game.imageUrl}
                alt={game.title}
                badge={game.categories.join(', ')}
            />
            <CardHeader>
                <CardTitle>{game.title}</CardTitle>
                <CardDescription>{game.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="game-catalogue-item-details">
                    <span className="game-catalogue-players">
                        <i className="fa-solid fa-user"></i>
                        {game.minPlayers}-{game.maxPlayers}
                    </span>
                    <span className="game-catalogue-playing-time">
                        <i className="fa-solid fa-clock"></i>
                        {game.playingTime}
                    </span>
                    <div className="game-catalogue-stars-container">
                        {[...Array(game.rating)].map((_, i) => (
                            <i key={i} className="fa-solid fa-star"></i>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}