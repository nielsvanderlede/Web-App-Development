export type User = {
    id: number,
    name: string,
    email: string
};

export type UserResponse = {
    id: number,
    name: string,
    email: string
};

export function toUser(raw: UserResponse): User {
    return {
        id: raw.id,
        name: raw.name,
        email: raw.email
    };
}