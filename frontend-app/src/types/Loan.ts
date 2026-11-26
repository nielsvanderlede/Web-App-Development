export type LoanItem = {
    id: number;
    title: string;
    type: "borrowed" | "lent"; // "borrowed" = je leent het van iemand, "lent" = je leent het uit aan iemand
    otherPerson: string;      // Eigenaar (als borrowed) of Lener (als lent)
    startDate: string;
    endDate: string;
    status: "active" | "pending" | "completed";
    statusLabel: string;
    extensionRequested?: boolean;
};
