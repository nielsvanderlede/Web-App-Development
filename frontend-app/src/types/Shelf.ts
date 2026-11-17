export type Shelf = {
    id: number,
    title: string,
    imageUrl: string
};

export type ShelfResponse = {
    id: number,
    title: string,
    imageUrl: string
}

export function toShelf(raw: ShelfResponse): Shelf {
    return {
        id: raw.id,
        title: raw.title,
        imageUrl: raw.imageUrl
    };
}