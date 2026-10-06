import styles from "./InputField.module.css";

export function Input(props) {
    const type = props.type;
    const id = props.id;
    const name = props.name;
    const min = props.min;
    const placeholder = props.placeholder;
    const value = props.value;

    return (
        <input className={styles.input} type={type} id={id} name={name} min={min} value={value} placeholder={placeholder} />
    );
}