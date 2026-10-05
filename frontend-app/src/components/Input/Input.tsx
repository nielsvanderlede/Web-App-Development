//import styles from "./InputField.module.css";

// type InputProps = {
//     type: "button" | "checkbox" | "color" | "date" | "datetime-local" | "email" | "file" | "hidden" | "image" | "month" | "number" | "password" | "radio" | "range" | "reset" | "search" | "submit" | "tel" | "text" | "time" | "url" | "week";
//     id: string;
//     name: string;
//     min: number;
//     placeholder: string;
// }

export function Input(props) {
    const type = props.type;
    const id = props.id;
    const name = props.name;
    const min = props.min;
    const placeholder = props.placeholder;
    const value = props.value;

    return (
        <input type={type} id={id} name={name} min={min} value={value} placeholder={placeholder} />
    );
}