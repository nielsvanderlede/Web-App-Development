import type React from "react";
import styles from "./Card.module.css";

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
    children?: React.ReactNode;
    className?: string;
    hoverable?: boolean;
    direction?: "row" | "column";
    as?: "article" | "div" | "section";
}

export function Card({
    children,
    className = "",
    hoverable = false,
    direction = "column",
    as: Component = "article",
    ...props
}: CardProps) {
    const combinedClassName = [
        styles.card,
        "card",
        direction === "row" ? styles.cardRow : "",
        direction === "row" ? "card-row" : "",
        hoverable ? styles.cardHoverable : "",
        hoverable ? "card-hoverable" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <Component className={combinedClassName} {...props}>
            {children}
        </Component>
    );
}

export default Card;

// Re-export all subcomponents and types for convenient imports like in shadcn
export { CardHeader } from "./CardHeader";
export type { CardHeaderProps } from "./CardHeader";
export { CardTitle } from "./CardTitle";
export type { CardTitleProps } from "./CardTitle";
export { CardDescription } from "./CardDescription";
export type { CardDescriptionProps } from "./CardDescription";
export { CardContent } from "./CardContent";
export type { CardContentProps } from "./CardContent";
export { CardFooter } from "./CardFooter";
export type { CardFooterProps } from "./CardFooter";
export { CardImage } from "./CardImage";
export type { CardImageProps } from "./CardImage";