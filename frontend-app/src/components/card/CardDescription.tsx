import type React from "react";
import styles from "./Card.module.css";

export interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {
    children?: React.ReactNode;
    className?: string;
}

export function CardDescription({
    children,
    className = "",
    ...props
}: CardDescriptionProps) {
    const combinedClassName = [styles.cardDescription, "card-description", className]
        .filter(Boolean)
        .join(" ");

    return (
        <p className={combinedClassName} {...props}>
            {children}
        </p>
    );
}

export default CardDescription;
