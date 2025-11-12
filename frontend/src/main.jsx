import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import SessionPage from "./pages/SessionPage.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<AdminPage />} />
                <Route path="/session/:unique_id" element={<SessionPage />} />
            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);
