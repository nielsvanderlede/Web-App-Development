//import styles from "./InputField.module.css";

type InputProps = {
    type: "button" | "checkbox" | "color" | "date" | "datetime-local" | "email" | "file" | "hidden" | "image" | "month" | "number" | "password" | "radio" | "range" | "reset" | "search" | "submit" | "tel" | "text" | "time" | "url" | "week";
    id: string;
    name: string;
    placeholder: string;
}

export function Input(props: InputProps) {
    return (
        <input type={props.type} id={props.id} name={props.name} placeholder={props.placeholder} />
    );
}