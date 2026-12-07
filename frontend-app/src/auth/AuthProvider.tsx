import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type { User } from "../types/User";
import * as usersApi from "../api/users";
import type { LoginData } from "../api/users";
import {
    clearToken,
    getToken,
    getTokenExpiry,
    setToken,
    setUnauthorizedHandler,
} from "../api/http";

const USER_KEY = "user";

function isExpired(token: string): boolean {
    const expiry = getTokenExpiry(token);
    return expiry === null || expiry <= Date.now();
}

// Only restore a saved user when there is also a token that has not expired yet.
// Otherwise we would show the app while every API call fails with 401.
function loadSavedUser(): User | null {
    const token = getToken();
    if (!token || isExpired(token)) {
        clearToken();
        localStorage.removeItem(USER_KEY);
        return null;
    }
    try {
        const saved = localStorage.getItem(USER_KEY);
        return saved ? (JSON.parse(saved) as User) : null;
    } catch {
        return null; // kapotte JSON in localStorage
    }
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(loadSavedUser);

    // Uitloggen = het token vergeten. De server houdt geen sessies bij,
    // dus zonder token weet de API niet meer wie we zijn.
    // Zodra user null is, stuurt ProtectedRoute naar het inlogscherm.
    const logout = useCallback(() => {
        clearToken();
        localStorage.removeItem(USER_KEY);
        setUser(null);
    }, []);

    const updateUser = useCallback((changes: Partial<User>) => {
        setUser((prev) => {
            if (!prev) return prev;
            const next = { ...prev, ...changes };
            localStorage.setItem(USER_KEY, JSON.stringify(next));
            return next;
        });
    }, []);

    async function login(data: LoginData): Promise<User> {
        const { token, user: loggedIn } = await usersApi.login(data);

        setToken(token);
        localStorage.setItem(USER_KEY, JSON.stringify(loggedIn));
        setUser(loggedIn);
        return loggedIn;
    }

    // De API antwoordt 401 op een verzoek mét token: verlopen of ongeldig. Uitloggen.
    useEffect(() => {
        setUnauthorizedHandler(logout);
        return () => setUnauthorizedHandler(null);
    }, [logout]);

    // Uit- of inloggen in een ander tabblad: neem dat hier over. Anders blijft dit tabblad
    // de oude gebruiker tonen terwijl apiFetch al het token van het andere tabblad meestuurt.
    useEffect(() => {
        function handleStorage(e: StorageEvent) {
            if (e.key === "token" || e.key === USER_KEY || e.key === null) {
                setUser(loadSavedUser());
            }
        }
        window.addEventListener("storage", handleStorage);
        return () => window.removeEventListener("storage", handleStorage);
    }, []);

    // Ook zonder API-call uitloggen op het moment dat het token verloopt.
    useEffect(() => {
        if (!user) return;
        const token = getToken();
        const expiry = token ? getTokenExpiry(token) : null;
        // Geen (leesbaar) token: meteen uitloggen (delay 0).
        // setTimeout kan niet verder vooruit dan ~24,8 dagen (2^31 - 1 ms).
        const delay = expiry === null
            ? 0
            : Math.min(Math.max(0, expiry - Date.now()), 2_147_483_647);
        const timer = setTimeout(logout, delay);
        return () => clearTimeout(timer);
    }, [user, logout]);

    return (
        <AuthContext.Provider value={{ user, login, logout, updateUser
         }}>
            {children}
        </AuthContext.Provider>
    );
}
