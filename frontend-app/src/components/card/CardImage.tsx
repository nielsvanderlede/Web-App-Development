import type React from "react";
import styles from "./Card.module.css";
import Badge from '../Badge';

export type BadgeColor =
    | 'primary'
    | 'secondary'
    | 'success'
    | 'danger'
    | 'warning'
    | 'info'
    | 'light'
    | 'dark'
    | 'muted';

export interface CardImageProps extends React.HTMLAttributes<HTMLDivElement> {
    src: string;
    alt?: string;
    badge?: React.ReactNode;
    badgeColor?: BadgeColor;
    aspectRatio?: string;
    height?: string | number;
    className?: string;
    imageClassName?: string;
    badgeClassName?: string;
}

export function CardImage({
    src,
    alt = "",
    badge,
    badgeColor = "success",
    aspectRatio = "16 / 9",
    height,
    className = "",
    imageClassName = "",
    badgeClassName = "",
    style,
    ...props
}: CardImageProps) {
    const containerStyle: React.CSSProperties = {
        ...style,
        ...(aspectRatio ? { aspectRatio } : {}),
        ...(height ? { height } : {}),
    };

    const containerClasses = [
        styles.cardImageContainer,
        "card-image-container",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const imageClasses = [
        styles.cardImage,
        "card-image",
        imageClassName,
    ]
        .filter(Boolean)
        .join(" ");

    const badgeClasses = [
        styles.cardBadge,
        "card-image-badge",
        badgeClassName,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={containerClasses} style={containerStyle} {...props}>
            <img src={src} alt={alt} className={imageClasses} />
            {badge && (
                <div className={badgeClasses}>
                    {typeof badge === "string" ? (
                        <Badge text={badge} color={badgeColor} />
                    ) : (
                        badge
                    )}
                </div>
            )}
        </div>
    );
}

export default CardImage;
