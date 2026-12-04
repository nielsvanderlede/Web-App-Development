import "./Input.css";

type InputProps = {
    type: string;
    className?: string;
    id?: string;
    name?: string;
    min?: number;
    minLength?: number;
    maxLength?: number;
    value?: string;
    placeholder?: string;
    required?: boolean;
    autoComplete?: string;
    invalid?: boolean; // markeert het veld als fout voor screenreaders
    describedBy?: string; // id van de hint/foutmelding bij dit veld
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export function Input({ className = "", type, id, name, min, minLength, maxLength, value, placeholder, required, autoComplete, invalid, describedBy, onChange }: InputProps) {
    return (
        <input
            className={className}
            type={type}
            id={id}
            name={name}
            min={min}
            minLength={minLength}
            maxLength={maxLength}
            value={value}
            placeholder={placeholder}
            required={required}
            autoComplete={autoComplete}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            onChange={onChange}
        />
    );
}
