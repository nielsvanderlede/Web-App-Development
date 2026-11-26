import type React from "react";
import styles from "./Card.module.css";

export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    className?: string;
}

export function CardContent({
    children,
    className = "",
    ...props
}: CardContentProps) {
    const combinedClassName = [styles.cardContent, "card-content", className]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={combinedClassName} {...props}>
            {children}
        </div>
    );
}

export default CardContent;
