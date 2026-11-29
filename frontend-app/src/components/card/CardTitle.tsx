import type React from "react";
import styles from "./Card.module.css";

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
    children?: React.ReactNode;
    className?: string;
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function CardTitle({
    children,
    className = "",
    as: Component = "h3",
    ...props
}: CardTitleProps) {
    const combinedClassName = [styles.cardTitle, "card-title", className]
        .filter(Boolean)
        .join(" ");

    return (
        <Component className={combinedClassName} {...props}>
            {children}
        </Component>
    );
}

export default CardTitle;
