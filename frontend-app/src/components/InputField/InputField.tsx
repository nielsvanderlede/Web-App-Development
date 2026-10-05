type Type = {
    type: string;
}

export function InputField({ type }: Type) {
    return (
        <input type={ type } />
    );
}