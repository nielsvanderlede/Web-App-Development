import type { ReactNode } from "react";

interface TitleHeaderProps {
    title: string;
    subtitle?: string;
    children?: ReactNode;
}

export default function TitleHeader({ title, subtitle, children }: TitleHeaderProps) {
    return (
        <header className="title-header">
            <div className="title-header-left">
                <h1>{title}</h1>
                {subtitle && <p>{subtitle}</p>}
            </div>
            {children && (
                <div className="title-header-right">
                    {children}
                </div>
            )}
        </header>
    );
}