import "./Input.css";

type InputProps = {
    type: string;
    className?: string;
    id?: string;
    name?: string;
    min?: number;
    value?: string;
    placeholder?: string;
    required?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function Input({ className = "", type, id, name, min, value, placeholder, required, onChange }: InputProps) {
    return (
        <input className={className} type={type} id={id} name={name} min={min} value={value} placeholder={placeholder} required={required} onChange={onChange} />
    );
}