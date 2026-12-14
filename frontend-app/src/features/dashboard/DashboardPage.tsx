import placeholder from "../../assets/images/placeholder.png";
import TitleHeader from "../../components/TitleHeader";
import * as sessionsApi from "../../api/sessions";
import * as signUpsApi from "../../api/signUp";
import * as gamesApi from "../../api/games";
import * as wishesApi from "../../api/wishes";

import {
    OverviewPanel,
    PopularGameItem,
    QuickActions,
    SessionItem,
    SummaryCard,
} from ".";
import type {
    DashboardSummary,
    QuickAction,
    SummaryCounts,
} from "../../types/Dashboard";
import styles from "./DashboardPage.module.css";
import type { Session } from "../../types/Session";
import { useFetch } from "../../hooks/useFetch";
import type { Game } from "../../types/Game";

import { useAuth } from "../../auth/useAuth";
import type { Offer } from "../../api/offers";
import type { Wish } from "../../types/Wish";
import { useEffect, useState } from "react";

const summaryItems: DashboardSummary[] = [
    { id: 1, key: "catalog",   icon: "fa-solid fa-book",      description: "Spellen in catalogus" },
    { id: 2, key: "owned",     icon: "fa-solid fa-inbox",     description: "Mijn spellen" },
    { id: 3, key: "available", icon: "fa-solid fa-handshake", description: "Beschikbaar te leen" },
    { id: 4, key: "sessions",  icon: "fa-solid fa-dice",      description: "Komende sessies" },
];

const quickActions: QuickAction[] = [
    { text: "+ Spel toevoegen", navigateTo: "/catalogue" },
    { text: "+ Sessie organiseren", navigateTo: "/sessions" },
    { text: "Spel uitlenen", navigateTo: "/lending" },
    { text: "Verlanglijst bekijken", navigateTo: "/wishlist" },
];

function DashboardPage() {
    const { user } = useAuth();
    const [upcomingSessions, setUpcomingSessions] = useState<Session[]>([]);

    const {
        data: sessions,
        loading: sessionsLoading,
        error: sessionsError,
        setData: setSessions,
    } = useFetch<Session[]>( sessionsApi.getAll, []);

    const {
        data: games,
        loading: gamesLoading,
        error: gamesError,
    } = useFetch<Game[]>(
        async () => {
            const allGames = await gamesApi.getAll();
            const topGames = allGames.sort((a, b) => b.rating - a.rating).slice(0, 3);
            return topGames
        },
        []
    );

    const {
        data: wishes,
        loading: wishesLoading,
        error: wishesError,
    } = useFetch<Wish[]>(wishesApi.getMine,[]);

    useEffect(() => {
        let cancelled = false;

        async function load() {
            const now = new Date();
            const start = (s: Session) => new Date(`${s.date}T${s.time}`);

            const upcoming = (sessions ?? [])
                .filter((s) => s.status === "ACTIVE" && start(s) >= now)
                .sort((a, b) => start(a).getTime() - start(b).getTime())
                .slice(0, 3);

            try {
                const result = await Promise.all(
                    upcoming.map(async (session) => ({
                        ...session,
                        signUps: await signUpsApi.getBySessionId(Number(session.id)),
                    }))
                );
                if (!cancelled) setUpcomingSessions(result);
            } catch (err) {
                console.error("Kon aanmeldingen niet laden", err);
            }
        }

        load();
        return () => { cancelled = true; };
    }, [sessions]);

    async function getUpcomingSessions() {
        const now = new Date();
        const start = (s: Session) => new Date(`${s.date}T${s.time}`);

        const upcoming = (sessions ?? [])
            .filter((s) => s.status === "ACTIVE" && start(s) >= now)
            .sort((a, b) => start(a).getTime() - start(b).getTime())
            .slice(0, 3);

        return Promise.all(
            upcoming.map(async (session) => ({
                ...session,
                signUps: await signUpsApi.getBySessionId(Number(session.id)),
            }))
        );
    }


    const counts: SummaryCounts = {
        catalog:   games?.length,
        owned:     games?.filter((g) => g.publisher === user?.name).length,
        available: wishes?.filter((g) => g.isOpen).length,
        sessions:  sessions?.length,
    };
    return (
        <>
            <TitleHeader title="Dashboard" subtitle={`Welkom terug, ${[user?.name]} - hier is het overzicht`} />

            <div className={styles.summaryGrid}>
                {summaryItems.map((item) => (
                <SummaryCard key={item.id} item={item} value={counts[item.key]} />
                ))}
            </div>

            <div className={styles.panels}>
                <OverviewPanel title="Komende sessies" linkText="Alles" linkTo="/sessions">
                    {sessionsLoading && <p>Laden...</p>}
                    {sessionsError && <p>{sessionsError}</p>}
                    {upcomingSessions.map((session) => (
                        <SessionItem key={session.id} session={session} />
                    ))}
                </OverviewPanel>

                <OverviewPanel title="Populaire spellen" linkText="Catalogus" linkTo="/catalogue">
                    {gamesLoading && <p>Laden...</p>}
                    {gamesError && <p>{gamesError}</p>}
                    {games?.map((game) => (
                        <PopularGameItem key={game.id} game={game} />
                    ))}
                </OverviewPanel>
            </div>

            <QuickActions actions={quickActions} />
        </>
    );
}

export default DashboardPage;
