import { createContext } from "react";
import type { User } from "../types/User";
import type { LoginData } from "../api/users";

export type AuthContextValue = {
    user: User | null;
    login: (data: LoginData) => Promise<User>;
    logout: () => void;
    updateUser: (changes: Partial<User>) => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
