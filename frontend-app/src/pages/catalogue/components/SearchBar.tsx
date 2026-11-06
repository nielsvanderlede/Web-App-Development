import { Input } from "../../../components/Input/Input";

interface SearchBarProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

export default function SearchBar({ searchQuery, setSearchQuery }: SearchBarProps) {
    return (
        <div className="filter-bar">
            <div className="search-bar">
                <Input
                    type="text"
                    placeholder="Zoek op titel..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
        </div>
    )
}