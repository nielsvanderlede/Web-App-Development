import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Loan from "./pages/Loan";
import Catalogue from "./pages/Catalogue";
import Lending from "./pages/Lending";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/catalogue" element={<Catalogue />} />
                    <Route path="/lending" element={<Lending />} />
                    <Route path="/loans" element={<Loan />} />
                    <Route path="/loan" element={<Loan />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;