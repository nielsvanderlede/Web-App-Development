import type React from "react";
import styles from "./Card.module.css";

export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    className?: string;
    bordered?: boolean;
}

export function CardFooter({
    children,
    className = "",
    bordered = false,
    ...props
}: CardFooterProps) {
    const combinedClassName = [
        styles.cardFooter,
        "card-footer",
        bordered ? styles.cardFooterBordered : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <footer className={combinedClassName} {...props}>
            {children}
        </footer>
    );
}

export default CardFooter;
