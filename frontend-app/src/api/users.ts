import type { User } from "../types/User";
import { apiFetch, errorFromResponse } from "./http";

type UserResponse = {
    id: number;
    name: string;
    email: string;
    role: string;
    isCommittee: boolean;
};

// What POST /api/users/login answers: the token plus who we are.
type LoginResponse = {
    token: string;
    user: UserResponse;
};

export type LoginResult = {
    token: string;
    user: User;
};

export type LoginData = {
    email: string;
    password: string;
};

export type CreateUserData = {
    name: string;
    email: string;
    password: string;
};

export type UpdateUserData = {
    name: string;
    email: string;
    password?: string; // alleen meesturen als het wachtwoord wijzigt
};

function toUser(raw: UserResponse): User {
    return {
        id: raw.id,
        name: raw.name,
        email: raw.email,
        role: raw.role,
        isCommittee: raw.isCommittee
    };
}

function toCreateRequestBody(data: CreateUserData) {
    return {
        name: data.name,
        email: data.email,
        password: data.password,
    };
}

function toUpdateRequestBody(data: UpdateUserData) {
    return {
        name: data.name,
        email: data.email,
        password: data.password,
    };
}

export async function getAll(): Promise<User[]> {
    const response = await apiFetch(`/api/users`);

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: UserResponse[] = await response.json();
    return raw.map(toUser);
}

export async function getById(id: number): Promise<User> {
    const response = await apiFetch(`/api/users/${id}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: UserResponse = await response.json();
    return toUser(raw);
}

export async function create(data: CreateUserData): Promise<User> {
    const response = await apiFetch(`/api/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toCreateRequestBody(data)),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: UserResponse = await response.json();
    return toUser(raw);
}

// The logged-in user, as determined by the token.
export async function getMe(): Promise<User> {
    const response = await apiFetch(`/api/users/me`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: UserResponse = await response.json();
    return toUser(raw);
}

// Updates the logged-in user's own account (the API takes the id from the token).
// The API answers 204 No Content, so there is no body to read.
export async function updateMe(data: UpdateUserData): Promise<void> {
    const response = await apiFetch(`/api/users/me`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toUpdateRequestBody(data)),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}

export async function login(data: LoginData): Promise<LoginResult> {
    const response = await apiFetch(`/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, password: data.password }),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: LoginResponse = await response.json();
    return { token: raw.token, user: toUser(raw.user) };
}
