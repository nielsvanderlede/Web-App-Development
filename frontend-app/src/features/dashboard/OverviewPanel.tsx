import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardTitle } from "../../components/card";
import styles from "./Dashboard.module.css";

type OverviewPanelProps = {
    title: string;
    linkText: string;
    linkTo: string;
    children: ReactNode;
};

// Kaart met een titel, een snelkoppeling naar de volledige pagina en een lijst met items
function OverviewPanel({ title, linkText, linkTo, children }: OverviewPanelProps) {
    return (
        <Card hoverable={true} className={styles.panel}>
            <div className={styles.panelHeader}>
                <CardTitle>{title}</CardTitle>
                <Link className={styles.shortcutLink} to={linkTo}>
                    {linkText}
                    <i className="fa-solid fa-arrow-right-long fa-l" aria-hidden="true"></i>
                </Link>
            </div>
            <CardContent className={styles.panelContent}>{children}</CardContent>
        </Card>
    );
}

export default OverviewPanel;
