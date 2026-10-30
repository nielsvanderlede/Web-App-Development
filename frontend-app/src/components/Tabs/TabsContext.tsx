import { createContext, useContext } from "react";

export interface TabsContextValue<T extends string = string> {
    activeTab?: T;
    onTabChange?: (value: T) => void;
}

export const TabsContext = createContext<TabsContextValue<any> | null>(null);

export function useTabsContext<T extends string = string>() {
    return useContext(TabsContext) as TabsContextValue<T> | null;
}
