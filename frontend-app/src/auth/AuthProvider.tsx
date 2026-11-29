import { useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type { User } from "../types/User";
import * as usersApi from "../api/users";
import type { LoginData } from "../api/users";

function loadSavedUser(): User | null {
    try {
        const saved = localStorage.getItem("user");
        return saved ? (JSON.parse(saved) as User) : null;
    } catch {
        return null; // kapotte JSON in localStorage
    }
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(loadSavedUser);

    async function login(data: LoginData): Promise<User> {
        const loggedIn = await usersApi.login(data);

        setUser(loggedIn);
        localStorage.setItem("user", JSON.stringify(loggedIn));
        return loggedIn;
    }

    function logout() {
        setUser(null);
        localStorage.removeItem("user");
    }

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}