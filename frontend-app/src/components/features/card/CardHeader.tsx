import type React from "react";
import styles from "./Card.module.css";

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    className?: string;
    image?: React.ReactNode;
}

export function CardHeader({
    children,
    className = "",
    image,
    ...props
}: CardHeaderProps) {
    const combinedClassName = [styles.cardHeader, "card-header", className]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={combinedClassName} {...props}>
            {image && <div className={styles.cardHeaderImage}>{image}</div>}
            {children}
        </div>
    );
}

export default CardHeader;