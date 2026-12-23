import { useState } from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { SubscriptionProvider } from "./context/SubscriptionContext";

import Sidebar from "./components/Sidebar"
import Dashboard from "./components/Dashboard"
import Subscriptions from "./components/Subscriptions";
import Upsert from "./components/Upsert";

export default function App() {
    const [darkMode, setDarkMode] = useState(false);

    return (
        <SubscriptionProvider>
            <BrowserRouter>
                <div className="flex flex-row">
                    <Sidebar darkMode={darkMode} setDarkMode={setDarkMode} />
                    <Routes>
                        <Route path="/" element={<Navigate to="/dashboard" replace />} />
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/subscriptions" element={<Subscriptions />} />
                        <Route path="/upsert" element={<Upsert />} />
                        <Route path="/upsert/:id" element={<Upsert />} />
                    </Routes>
                </div>
            </BrowserRouter>
        </SubscriptionProvider>
    )
}