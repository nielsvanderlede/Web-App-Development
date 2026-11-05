import placeholder from "../../public/assets/images/placeholder.png";
import TitleHeader from "../components/TitleHeader";
import {
    OverviewPanel,
    PopularGameItem,
    QuickActions,
    SessionItem,
    SummaryCard,
} from "../components/features/dashboard";
import type {
    DashboardSummary,
    PopularGame,
    QuickAction,
    UpcomingSession,
} from "../types/Dashboard";
import styles from "./dashboard.module.css";

// Tijdelijke voorbeelddata totdat het dashboard aan de backend gekoppeld is
const summaryItems: DashboardSummary[] = [
    { id: 1, icon: "fa-solid fa-folder-open", title: "Item", description: "Sum van items" },
    { id: 2, icon: "fa-solid fa-folder-open", title: "Item", description: "Sum van items" },
    { id: 3, icon: "fa-solid fa-folder-open", title: "Item", description: "Sum van items" },
    { id: 4, icon: "fa-solid fa-folder-open", title: "Item", description: "Sum van items" },
];

const upcomingSessions: UpcomingSession[] = [
    {
        id: 1,
        gameTitle: "Titel spel",
        location: "Locatie",
        imageUrl: placeholder,
        participants: 4,
        maxParticipants: 4,
    },
];

const popularGames: PopularGame[] = [
    {
        id: 1,
        title: "Titel spel",
        imageUrl: placeholder,
        players: "[x]-[x]",
        duration: "[x]",
        rating: 4,
    },
];

const quickActions: QuickAction[] = [
    { text: "+ Spel toevoegen", navigateTo: "/catalogue" },
    { text: "+ Sessie organiseren", navigateTo: "/sessions" },
    { text: "Spel uitlenen", navigateTo: "/lending" },
    { text: "Verlanglijst bekijken", navigateTo: "/wishlist" },
];

function Dashboard() {
    return (
        <>
            <TitleHeader title="Dashboard" subtitle="Welkom terug, [voornaam] - hier is het overzicht" />

            <div className={styles.summaryGrid}>
                {summaryItems.map((item) => (
                    <SummaryCard key={item.id} item={item} />
                ))}
            </div>

            <div className={styles.panels}>
                <OverviewPanel title="Komende sessies" linkText="Alles" linkTo="/sessions">
                    {upcomingSessions.map((session) => (
                        <SessionItem key={session.id} session={session} />
                    ))}
                </OverviewPanel>

                <OverviewPanel title="Populaire spellen" linkText="Catalogus" linkTo="/catalogue">
                    {popularGames.map((game) => (
                        <PopularGameItem key={game.id} game={game} />
                    ))}
                </OverviewPanel>
            </div>

            <QuickActions actions={quickActions} />
        </>
    );
}

export default Dashboard;
