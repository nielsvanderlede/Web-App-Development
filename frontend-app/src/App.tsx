import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/dashboard.tsx";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;