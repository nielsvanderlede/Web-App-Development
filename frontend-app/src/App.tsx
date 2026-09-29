import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.tsx";
import Dashboard from "./pages/dashboard.tsx";
import Catalogue from "./pages/catalogue.tsx";
import Lending from "./pages/lending.tsx";
import Game from "./pages/game.tsx";
import Collection from "./pages/collection.tsx";
import Sessions from "./pages/sessions.tsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/collection" element={<Collection />} />
                    <Route path="/catalogue" element={<Catalogue />} />
                    <Route path="/lending" element={<Lending />} />
                    <Route path="/game" element={<Game />} />
                    <Route path="/sessions" element={<Sessions />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;