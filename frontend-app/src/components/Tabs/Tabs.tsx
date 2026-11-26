import type React from "react";
import styles from "./Tabs.module.css";
import { TabsContext, type TabsContextValue } from "./TabsContext";
import Tab from "./Tab";

export interface TabItem<T extends string = string> {
    value: T;
    label?: React.ReactNode;
    count?: number | string;
    disabled?: boolean;
}

export type TabOption<T extends string = string> = T | TabItem<T>;

export interface TabsProps<T extends string = string>
    extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
    tabs?: readonly TabOption<T>[];
    activeTab?: T;
    value?: T;
    onChange?: (value: T) => void;
    onTabChange?: (value: T) => void;
    className?: string;
    ariaLabel?: string;
    children?: React.ReactNode;
}

export function Tabs<T extends string = string>({
    tabs,
    activeTab,
    value,
    onChange,
    onTabChange,
    className = "",
    ariaLabel = "Tabs",
    children,
    ...props
}: TabsProps<T>) {
    const currentTab = activeTab ?? value;
    const handleChange = (tab: T) => {
        onChange?.(tab);
        onTabChange?.(tab);
    };

    // The context stores plain strings; every tab value is a T because Tab only receives T values.
    const contextValue: TabsContextValue = {
        activeTab: currentTab,
        onTabChange: (tab) => handleChange(tab as T),
    };

    const combinedClassName = [
        styles.tabs,
        "category-bar",
        "tabs-container",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <TabsContext.Provider value={contextValue}>
            <div
                role="tablist"
                aria-label={ariaLabel}
                className={combinedClassName}
                {...props}
            >
                {children
                    ? children
                    : tabs?.map((tab) => {
                          const isObject = typeof tab === "object" && tab !== null;
                          const tabValue = isObject ? (tab as TabItem<T>).value : (tab as T);
                          const tabLabel = isObject ? (tab as TabItem<T>).label ?? tabValue : tabValue;
                          const tabCount = isObject ? (tab as TabItem<T>).count : undefined;
                          const isDisabled = isObject ? (tab as TabItem<T>).disabled : undefined;

                          return (
                              <Tab<T>
                                  key={tabValue}
                                  value={tabValue}
                                  count={tabCount}
                                  disabled={isDisabled}
                              >
                                  {tabLabel}
                              </Tab>
                          );
                      })}
            </div>
        </TabsContext.Provider>
    );
}

export default Tabs;
