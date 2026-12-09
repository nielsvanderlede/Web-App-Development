import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import DashboardPage from "./features/dashboard/DashboardPage";
import LendingPage from "./features/lending/LendingPage";
import WishlistPage from "./features/wishlist/WishlistPage";
import MemberWishlistPage from "./features/wishlist/MemberWishlistPage";
import LoginPage from "./auth/LoginPage";
import RegisterPage from "./auth/RegisterPage";
import LoansPage from "./features/loans/LoansPage";
import GameDetailPage from "./features/catalogue/GameDetailPage";
import CollectionPage from "./features/collection/CollectionPage";
import SessionsPage from "./features/sessions/SessionsPage";
import SessionDetailPage from "./features/sessions/SessionDetailPage";
import TradingPage from "./features/trading/TradingPage";
import CataloguePage from "./features/catalogue/CataloguePage";
import ShelfPage from "./features/collection/ShelfPage";
import { AuthProvider } from "./auth/AuthProvider";
import ProtectedRoute from "./auth/ProtectedRoute";
import ProfilePage from "./features/profile/ProfilePage";
import CollectionRecordPage from "./features/collection/CollectionRecordPage";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    <Route path="/" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route element={<ProtectedRoute/>}>
                        <Route element={<Layout />}>
                            <Route path="/dashboard" element={<DashboardPage />} />
                            <Route path="/lending" element={<LendingPage />} />
                            <Route path="/wishlist" element={<WishlistPage />} />
                            <Route path="/users/:id/wishlist" element={<MemberWishlistPage />} />
                            <Route path="/trading" element={<TradingPage />} />

                            <Route path="/" element={<DashboardPage />} />
                            <Route path="/collection" element={<CollectionPage />} />
                            <Route path="/shelf/:id" element={<ShelfPage />} />
                            <Route path="/collectionrecord/:id" element={<CollectionRecordPage />} />
                            <Route path="/catalogue" element={<CataloguePage />} />
                            <Route path="/lending" element={<LendingPage />} />
                            <Route path="/loans" element={<LoansPage />} />
                            <Route path="/loan" element={<LoansPage />} />
                            <Route path="/game/:id" element={<GameDetailPage />} />
                            <Route path="/sessions" element={<SessionsPage />} />
                            <Route path="/session/:id" element={<SessionDetailPage />} />
                            <Route path="/profile/:id" element={<ProfilePage />} />
                        </Route>
                    </Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
