import styles from './Badge.module.css';

interface BadgeProps {
    text: string;
    color?:
    'primary'
    | 'secondary'
    | 'success'
    | 'danger'
    | 'warning'
    | 'info'
    | 'light'
    | 'dark'
    | 'muted';
    icon?: string;

}

function Badge({ text, color = 'primary', icon }: BadgeProps) {
    return (
        <span className={`${styles['badge-item']} ${styles[color]}`}>
            {icon && <i className={`${styles['badge-icon']} fa-solid ${icon}`}></i>}
            {text}
        </span>
    );
}

export default Badge;