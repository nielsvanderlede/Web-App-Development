import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout.tsx";
import Dashboard from "./pages/dashboard.tsx";
import Lending from "./pages/lending.tsx";
import Wishlist from "./pages/wishlist/Wishlist.tsx";
import Login from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import Loan from "./pages/Loan";
import Game from "./pages/game.tsx";
import Collection from "./pages/collection.tsx";
import Sessions from "./pages/sessions/sessions.tsx";
import Session from "./pages/sessions/session.tsx";
import Trading from "./pages/trading/Trading.tsx";
import Catalogue from "./pages/catalogue/Catalogue.tsx";
import Shelf from "./pages/shelf.tsx";
import { AuthProvider } from "./auth/AuthContext.tsx";
import ProtectedRoute from "./auth/ProtectedRoute.tsx";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route element={<ProtectedRoute/>}>
                        <Route element={<Layout />}>
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/lending" element={<Lending />} />
                            <Route path="/wishlist" element={<Wishlist />} />
                            <Route path="/trading" element={<Trading />} />

                            <Route path="/" element={<Dashboard />} />
                            <Route path="/collection" element={<Collection />} />
                            <Route path="/shelf/:id" element={<Shelf />} />
                            <Route path="/catalogue" element={<Catalogue />} />
                            <Route path="/lending" element={<Lending />} />
                            <Route path="/loans" element={<Loan />} />
                            <Route path="/loan" element={<Loan />} />
                            <Route path="/game/:id" element={<Game />} />
                            <Route path="/sessions" element={<Sessions />} />
                            <Route path="/session/:id" element={<Session />} />
                        </Route>
                    </Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
