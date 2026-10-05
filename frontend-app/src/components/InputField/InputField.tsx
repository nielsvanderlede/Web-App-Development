import styles from "./InputField.module.css";

type Type = {
    type: string;
}

export function InputField({ type }: Type) {
    return (
        <input className={styles.inputfield} type={ type } />
    );
}