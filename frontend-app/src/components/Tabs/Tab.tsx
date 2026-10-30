import type React from "react";
import styles from "./Tabs.module.css";
import { useTabsContext } from "./TabsContext";

export interface TabProps<T extends string = string>
    extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "onSelect"> {
    value: T;
    active?: boolean;
    label?: React.ReactNode;
    count?: number | string;
    children?: React.ReactNode;
    className?: string;
    onSelect?: (value: T) => void;
}

export function Tab<T extends string = string>({
    value,
    active,
    label,
    count,
    children,
    className = "",
    disabled,
    onClick,
    onSelect,
    ...props
}: TabProps<T>) {
    const context = useTabsContext<T>();
    const isTabActive = active !== undefined ? active : context?.activeTab === value;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(e);
        if (!e.defaultPrevented && !disabled) {
            onSelect?.(value);
            context?.onTabChange?.(value);
        }
    };

    const combinedClassName = [
        styles.tab,
        "category-card-item",
        "tab-item",
        isTabActive ? styles.active : "",
        isTabActive ? "active" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <button
            type="button"
            role="tab"
            aria-selected={isTabActive}
            disabled={disabled}
            className={combinedClassName}
            onClick={handleClick}
            {...props}
        >
            {children ?? label ?? value}
            {count !== undefined && count !== null && (
                <span className={styles.badge}>{count}</span>
            )}
        </button>
    );
}

export default Tab;
