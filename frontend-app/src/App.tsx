import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Loan from "./pages/Loan";
import Catalogue from "./pages/Catalogue";
import Lending from "./pages/Lending";
import Game from "./pages/game.tsx";
import Collection from "./pages/collection.tsx";
import Sessions from "./pages/sessions.tsx";
import Session from "./pages/session.tsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/collection" element={<Collection />} />
                    <Route path="/catalogue" element={<Catalogue />} />
                    <Route path="/lending" element={<Lending />} />
                    <Route path="/loans" element={<Loan />} />
                    <Route path="/loan" element={<Loan />} />
                    <Route path="/game" element={<Game />} />
                    <Route path="/sessions" element={<Sessions />} />
                    <Route path="/session" element={<Session />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;