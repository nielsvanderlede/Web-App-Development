import placeholder from "../../assets/images/placeholder.png";
import TitleHeader from "../../components/TitleHeader";
import * as sessionsApi from "../../api/sessions";
import * as signUpsApi from "../../api/signUp";

import {
    OverviewPanel,
    PopularGameItem,
    QuickActions,
    SessionItem,
    SummaryCard,
} from ".";
import type {
    DashboardSummary,
    PopularGame,
    QuickAction,
    UpcomingSession,
} from "../../types/Dashboard";
import styles from "./DashboardPage.module.css";
import type { Session } from "../../types/Session";
import { useFetch } from "../../hooks/useFetch";

// Tijdelijke voorbeelddata totdat het dashboard aan de backend gekoppeld is
const summaryItems: DashboardSummary[] = [
    { id: 1, icon: "fa-solid fa-folder-open", title: "Item", description: "Sum van items" },
    { id: 2, icon: "fa-solid fa-folder-open", title: "Item", description: "Sum van items" },
    { id: 3, icon: "fa-solid fa-folder-open", title: "Item", description: "Sum van items" },
    { id: 4, icon: "fa-solid fa-folder-open", title: "Item", description: "Sum van items" },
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

function DashboardPage() {

    const {
        data: sessions,
        loading,
        error,
        setData: setSessions,
    } = useFetch<Session[]>(
        async () => {
            const allSessions = await sessionsApi.getAll();
            const now = new Date();
            const start = (s: Session) => new Date(`${s.date}T${s.time}`);

            const upcoming = allSessions
                .filter(s => s.status === "ACTIVE" && start(s) >= now)
                .sort((a, b) => start(a).getTime() - start(b).getTime())
                .slice(0, 3);

            return Promise.all(
                upcoming.map(async session => ({
                    ...session,
                    signUps: await signUpsApi.getBySessionId(Number(session.id)),
                }))
            );
        },
        []
);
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
                    {sessions?.map((session) => (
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

export default DashboardPage;
