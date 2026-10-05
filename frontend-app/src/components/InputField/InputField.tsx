import styles from "./InputField.module.css";

type Type = {
    type: "button" | "checkbox" | "color" | "date" | "datetime-local" | "email" | "file" | "hidden" | "image" | "month" | "number" | "password" | "radio" | "range" | "reset" | "search" | "submit" | "tel" | "text" | "time" | "url" | "week";
}

export function InputField({ type }: Type) {
    return (
        <input className={styles.inputfield} type={ type } />
    );
}