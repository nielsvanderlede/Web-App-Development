import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.tsx";
import Dashboard from "./pages/dashboard.tsx";
import Catalogue from "./pages/catalogue.tsx";
import Lending from "./pages/lending.tsx";
import Wishlist from "./pages/wishlist/Wishlist.tsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/catalogue" element={<Catalogue />} />
                    <Route path="/lending" element={<Lending />} />
                    <Route path="/wishlist" element={<Wishlist />} />

                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;