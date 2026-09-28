import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.tsx";
import Dashboard from "./pages/dashboard.tsx";
import Catalogue from "./pages/catalogue.tsx";
import Lending from "./pages/lending.tsx";
import Wishlist from "./pages/wishlist/Wishlist.tsx";
import Login from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route element={<Layout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/catalogue" element={<Catalogue />} />
                    <Route path="/lending" element={<Lending />} />
                    <Route path="/wishlist" element={<Wishlist />} />

                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;