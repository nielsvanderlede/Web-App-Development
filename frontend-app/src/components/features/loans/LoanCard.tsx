import type { LoanItem } from "../../../pages/Loan";
import Card, { CardTitle, CardContent } from "../card";

interface LoanCardProps {
    item: LoanItem;
    handleRequestExtension: (id: number) => void;
    handleEndLoan: (id: number) => void;
}

export default function LoanCard({ item, handleRequestExtension, handleEndLoan }: LoanCardProps) {
    return (
        <Card
            direction="row"
            hoverable={item.status !== "completed"}
            className={`loan-card ${item.status === "completed" ? "loan-card-completed" : ""}`}
            key={item.id}
        >
            <CardContent style={{ padding: 0, width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
                <div className="loan-info">
                    <div className="loan-type-tag">
                        {item.type === "borrowed" ? (
                            <span className="type-badge type-borrowed">
                                <i className="fa-solid fa-arrow-down-long"></i> Je leent dit spel
                            </span>
                        ) : (
                            <span className="type-badge type-lent">
                                <i className="fa-solid fa-arrow-up-long"></i> Je leent dit spel uit
                            </span>
                        )}
                    </div>

                    <CardTitle className="loan-game-title">{item.title}</CardTitle>

                    <p className="loan-meta">
                        {item.type === "borrowed" ? (
                            <>Eigenaar: <strong>{item.otherPerson}</strong></>
                        ) : (
                            <>Geleend door: <strong>{item.otherPerson}</strong></>
                        )}
                    </p>

                    {/* Startdatum en einddatum */}
                    <div className="loan-dates">
                        <span className="date-item">
                            <i className="fa-regular fa-calendar-check"></i>
                            <strong>Startdatum:</strong> {item.startDate}
                        </span>
                        <span className="date-separator">&rarr;</span>
                        <span className="date-item">
                            <i className="fa-regular fa-calendar-xmark"></i>
                            <strong>Einddatum:</strong> {item.endDate}
                        </span>
                    </div>

                    {item.extensionRequested && item.status !== "completed" && (
                        <div className="extension-notice">
                            <i className="fa-solid fa-clock-rotate-left"></i> Verlenging is aangevraagd
                        </div>
                    )}
                </div>

                <div className="loan-side">
                    <div className="loan-status-container">
                        <span
                            className={`loan-badge ${item.status === "active"
                                ? "badge-approved"
                                : item.status === "pending"
                                    ? "badge-pending"
                                    : "badge-completed"
                                }`}
                        >
                            {item.statusLabel}
                        </span>
                    </div>

                    {/* Actieknoppen */}
                    <div className="loan-actions">
                        {item.status !== "completed" && (
                            <>
                                {/* Button om verlenging aan te vragen (alleen als nog niet aangevraagd) */}
                                {item.status === "active" && !item.extensionRequested && (
                                    <button
                                        type="button"
                                        className="btn-loan-action btn-extend"
                                        onClick={() => handleRequestExtension(item.id)}
                                    >
                                        <i className="fa-solid fa-clock-rotate-left"></i> Verlenging aanvragen
                                    </button>
                                )}

                                {/* Button om loan te beëindigen nadat spel teruggegeven is */}
                                <button
                                    type="button"
                                    className="btn-loan-action btn-end"
                                    onClick={() => handleEndLoan(item.id)}
                                >
                                    <i className="fa-solid fa-check"></i> Spel teruggegeven
                                </button>
                            </>
                        )}

                        {item.status === "completed" && (
                            <span className="loan-ended-text">
                                <i className="fa-solid fa-circle-check"></i> Lening afgerond
                            </span>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}