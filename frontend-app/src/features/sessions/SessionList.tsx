import type { Session } from "../../types/Session";
import SessionCard from "./SessionCard";

interface SessionListProps {
    filteredSessions: Session[];
    handleRedirect?: (id: string) => void;
}

export default function SessionList({ filteredSessions }: SessionListProps) {
    return (
        <>
            {filteredSessions.map((session) => (
                <SessionCard key={session.id} session={session}/>
            ))}
        </>
    );
}