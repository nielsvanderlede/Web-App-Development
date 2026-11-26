import { useState } from "react";
import { Link } from "react-router-dom";
import "./Loans.css";
import LoanCard from "./LoanCard";
import LoanFilter from "./LoanFilter";
import TitleHeader from "../../components/TitleHeader";
import type { LoanItem } from "../../types/Loan";

const initialLoans: LoanItem[] = [
    {
        id: 1,
        title: "Pandemic",
        type: "borrowed",
        otherPerson: "Noor Meijer",
        startDate: "5 sep 2026",
        endDate: "19 sep 2026",
        status: "active",
        statusLabel: "Actief geleend",
    },
    {
        id: 2,
        title: "Catan",
        type: "lent",
        otherPerson: "Sophie Janssen",
        startDate: "1 sep 2026",
        endDate: "22 sep 2026",
        status: "active",
        statusLabel: "Actief uitgeleend",
    },
    {
        id: 3,
        title: "Ticket to Ride: Europa",
        type: "borrowed",
        otherPerson: "Lars Bakker",
        startDate: "8 sep 2026",
        endDate: "22 sep 2026",
        status: "pending",
        statusLabel: "In behandeling",
    },
    {
        id: 4,
        title: "Wingspan",
        type: "lent",
        otherPerson: "Emma de Vries",
        startDate: "15 aug 2026",
        endDate: "29 aug 2026",
        status: "completed",
        statusLabel: "Teruggegeven",
    },
];

export default function LoansPage() {
    const [loans, setLoans] = useState<LoanItem[]>(initialLoans);
    const [filter, setFilter] = useState<"all" | "borrowed" | "lent">("all");

    // Button 1: Verlenging aanvragen
    const handleRequestExtension = (id: number) => {
        setLoans((prev) =>
            prev.map((item) => {
                if (item.id === id) {
                    return {
                        ...item,
                        extensionRequested: true,
                    };
                }
                return item;
            })
        );
    };

    // Button 2: Loan beëindigen nadat spel is teruggegeven
    const handleEndLoan = (id: number) => {
        setLoans((prev) =>
            prev.map((item) => {
                if (item.id === id) {
                    return {
                        ...item,
                        status: "completed",
                        statusLabel: "Teruggegeven",
                    };
                }
                return item;
            })
        );
    };

    const filteredLoans = loans.filter((item) => {
        if (filter === "borrowed") return item.type === "borrowed";
        if (filter === "lent") return item.type === "lent";
        return true;
    });

    return (
        <div className="loan-container">
            <Link to="/lending" className="back-link">
                &larr; Terug naar uitleendienst
            </Link>

            <TitleHeader title="Leningen &amp; Uitleningen" subtitle="Overzicht van spellen die je leent of uitleent" />

            {/* Filterknoppen: Alle / Geleend / Uitgeleend */}
            <LoanFilter filter={filter} setFilter={setFilter} loans={loans} />

            <div className="loan-list">
                {filteredLoans.map((item) => (
                    <LoanCard key={item.id} item={item} handleRequestExtension={handleRequestExtension} handleEndLoan={handleEndLoan} />
                ))}
            </div>
        </div>
    );
}