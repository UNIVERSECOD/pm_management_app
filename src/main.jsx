import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./shared/layout/AppLayout.jsx";
import DashboardPage from "./pages/dashboard/DashboardPage.jsx";
import RequestsPage from "./pages/requests/RequestsPage.jsx";
import RequestDetailsPage from "./pages/request-details/RequestDetailsPage.jsx";
import ProjectExecutionPage from "./pages/project-execution/ProjectExecutionPage.jsx";
import TasksPage from "./pages/tasks/TasksPage.jsx";
import FilesPage from "./pages/files/FilesPage.jsx";
import ReportsPage from "./pages/reports/ReportsPage.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Navigate to="/ana-panel" replace />} />
          <Route path="/ana-panel" element={<DashboardPage />} />
          <Route path="/sorgular" element={<RequestsPage />} />
          <Route path="/sorgular/:requestId" element={<RequestDetailsPage />} />
          <Route path="/layihe-icrasi" element={<ProjectExecutionPage />} />
          <Route path="/tapsiriqlar" element={<TasksPage />} />
          <Route path="/fayllar" element={<FilesPage />} />
          <Route path="/hesabatlar" element={<ReportsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
