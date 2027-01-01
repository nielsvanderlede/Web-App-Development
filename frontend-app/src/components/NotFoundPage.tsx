import { Link } from "react-router-dom";
import TitleHeader from "./TitleHeader";

export default function NotFoundPage() {
    return (
        <>
            <TitleHeader
                title="Pagina niet gevonden"
                subtitle="Deze pagina bestaat niet (404). Controleer het adres of ga terug naar het dashboard."
            />
            <Link to="/dashboard" className="button button-md">Naar dashboard</Link>
        </>
    );
}
