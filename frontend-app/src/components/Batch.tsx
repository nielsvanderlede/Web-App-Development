import styles from './batch.module.css';

interface BatchProps {
    text: string;
    color: string;
}

function Batch({ text, color }: BatchProps) {
    return (
        <span className={`${styles['batch-item']} ${styles[color]}`}>
            {text}
        </span>
    );
}

export default Batch;