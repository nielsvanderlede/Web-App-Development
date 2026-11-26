import type { User } from "../types/User";
import { baseUrl, errorFromResponse } from "./http";

type UserResponse = {
    id: number;
    name: string;
    email: string;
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
        email: raw.email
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
    const response = await fetch(`${baseUrl}/api/users`);

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: UserResponse[] = await response.json();
    return raw.map(toUser);
}

export async function getById(id: number): Promise<User> {
    const response = await fetch(`${baseUrl}/api/users/${id}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: UserResponse = await response.json();
    return toUser(raw);
}

export async function create(data: CreateUserData): Promise<User> {
    const response = await fetch(`${baseUrl}/api/users`, {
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

export async function update(id: number, data: UpdateUserData): Promise<User> {
    const response = await fetch(`${baseUrl}/api/users/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toUpdateRequestBody(data)),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: UserResponse = await response.json();
    return toUser(raw);
}

export async function remove(id: number): Promise<void> {
    const response = await fetch(`${baseUrl}/api/users/${id}`, {
        method: "DELETE",
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}

export async function login(data: LoginData): Promise<User> {
    const response = await fetch(`${baseUrl}/api/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.email, password: data.password }),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: UserResponse = await response.json();
    return toUser(raw);
}
