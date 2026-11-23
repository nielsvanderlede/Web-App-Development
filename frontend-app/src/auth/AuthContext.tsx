import { createContext, useContext, useState, type ReactNode } from "react";
import type { User } from "../types/User";
import { baseUrl, errorFromResponse } from "../api/http";

export type LoginData = {
    email: string;
    password: string;
};

type UserResponse = {
    id: number;
    name: string;
    email: string;
};

type AuthContextValue = {
    user: User | null;
    login: (data: LoginData) => Promise<User>;
    logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function toUser(raw: UserResponse): User {
    return {
        id: raw.id,
        name: raw.name,
        email: raw.email,
    };
}

function loadSavedUser(): User | null {
    try {
        const saved = localStorage.getItem("user");
        return saved ? (JSON.parse(saved) as User) : null;
    } catch {
        return null; // kapotte JSON in localStorage
    }
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === null) {
        throw new Error("useAuth must be used inside an AuthProvider");
    }
    return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(loadSavedUser);

    async function login(data: LoginData): Promise<User> {
        const response = await fetch(`${baseUrl}/api/users/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: data.email, password: data.password }),
        });
        if (!response.ok) {
            throw await errorFromResponse(response);
        }
        const loggedIn = toUser((await response.json()) as UserResponse);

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