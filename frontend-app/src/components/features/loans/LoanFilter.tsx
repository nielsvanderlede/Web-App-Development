import type { LoanItem } from "../../../pages/Loan";

interface LoanFilterProps {
    filter: "all" | "borrowed" | "lent";
    setFilter: (filter: "all" | "borrowed" | "lent") => void;
    loans: LoanItem[];
}

export default function LoanFilter({ filter, setFilter, loans }: LoanFilterProps) {
    return (
        <div className="loan-filter-bar">
            <button
                type="button"
                className={`loan-filter-btn ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
            >
                Alle ({loans.length})
            </button>
            <button
                type="button"
                className={`loan-filter-btn ${filter === "borrowed" ? "active" : ""}`}
                onClick={() => setFilter("borrowed")}
            >
                Ik leen ({loans.filter((l) => l.type === "borrowed").length})
            </button>
            <button
                type="button"
                className={`loan-filter-btn ${filter === "lent" ? "active" : ""}`}
                onClick={() => setFilter("lent")}
            >
                Ik leen uit ({loans.filter((l) => l.type === "lent").length})
            </button>
        </div>
    )
}