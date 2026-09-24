import { Outlet } from "react-router-dom";
import Navbar from "./navbar.tsx";

export default function Layout({ children }: { children?: React.ReactNode }) {
    return (
        <>
            <Navbar />
            <main className="body-container">
                {children ?? <Outlet />}
            </main>
        </>
    );
}