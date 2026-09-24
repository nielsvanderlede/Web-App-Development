import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/dashboard.tsx";
import Catalogue from "./pages/catalogue.tsx";
import Lending from "./pages/lending.tsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/catalogue" element={<Catalogue />} />
                <Route path="/lending" element={<Lending />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;