import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./tailwind.css";

import Header from "./components/header/header";
import Sidebar from "./components/sidebar/sidebar";
import Home from "./pages/home";
import Error from "./pages/error";
import BackendError from "./pages/backend_error";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <div className="flex flex-1 flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <Routes>
            <Route path="/" element={<Navigate to="/user/12" />} />
            <Route path="/user/:id" element={<Home />} />
            <Route path="/error" element={<Error />} />
            <Route path="/server-error" element={<BackendError />} />
            <Route path="*" element={<Navigate to="/error" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  </BrowserRouter>,
);
