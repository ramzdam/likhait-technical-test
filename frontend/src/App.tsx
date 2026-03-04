import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import HistoryPage from "./pages/HistoryPage";
import CategoriesPage from "./pages/CategoriesPage";
import { COLORS } from "./constants/colors";

function App() {
  const getInitialPage = () => {
    const path = window.location.pathname;
    if (path === "/categories") return "categories";
    return "history";
  };

  const [currentPage, setCurrentPage] = useState(getInitialPage);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.history.pushState({}, "", `/${page === "history" ? "" : page}`);
  };

  const appStyle: React.CSSProperties = {
    display: "flex",
    minHeight: "100vh",
    background: COLORS.secondary.s01,
  };

  const mainStyle: React.CSSProperties = {
    flex: 1,
    marginLeft: isSidebarCollapsed ? "80px" : "360px",
    transition: "margin-left 0.3s ease",
  };

  return (
    <div style={appStyle}>
      <Sidebar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />
      <main style={mainStyle}>
        {currentPage === "history" && <HistoryPage />}
        {currentPage === "categories" && <CategoriesPage />}
      </main>
    </div>
  );
}

export default App;