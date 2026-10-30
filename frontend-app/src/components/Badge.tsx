import styles from './badge.module.css';

interface BadgeProps {
    text: string;
    color: string;
    icon?: string;

}

function Badge({ text, color, icon }: BadgeProps) {
    return (
        <span className={`${styles['badge-item']} ${styles[color]}`}>
            {icon && <i className={`${styles['badge-icon']} fa-solid ${icon}`}></i>}
            {text}
        </span>
    );
}

export default Badge;