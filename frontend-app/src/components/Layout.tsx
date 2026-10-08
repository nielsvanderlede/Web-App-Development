import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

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