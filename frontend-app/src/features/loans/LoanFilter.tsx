import Tabs, { type TabItem } from "../../components/Tabs";
import type { LoanItem } from "../../types/Loan";

export type LoanFilterType = "all" | "borrowed" | "lent";

interface LoanFilterProps {
    filter: LoanFilterType;
    setFilter: (filter: LoanFilterType) => void;
    loans: LoanItem[];
}

export default function LoanFilter({ filter, setFilter, loans }: LoanFilterProps) {
    const tabs: TabItem<LoanFilterType>[] = [
        {
            value: "all",
            label: "Alle",
            count: loans.length,
        },
        {
            value: "borrowed",
            label: "Ik leen",
            count: loans.filter((l) => l.type === "borrowed").length,
        },
        {
            value: "lent",
            label: "Ik leen uit",
            count: loans.filter((l) => l.type === "lent").length,
        },
    ];

    return (
        <div className="loan-filter-bar">
            <Tabs<LoanFilterType>
                tabs={tabs}
                activeTab={filter}
                onChange={setFilter}
            />
        </div>
    );
}