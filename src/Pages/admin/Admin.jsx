// Admin.jsx - Página principal do painel administrativo
import React, { useState, useEffect } from "react";
import { Routes, Route, NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Image,
  FileText,
  Briefcase,
  Users,
  Mail,
  Settings,
  LogOut,
  Menu,
  X,
  Upload,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Trash2,
  Edit,
  Save,
  Plus,
} from "lucide-react";
import "./Admin.css";

// Components do Admin
import AdminLogin from "./AdminLogin";
import DashboardOverview from "./DashboardOverview";
import GalleryManager from "./GalleryManager";

import RecrutamentoManager from "./RecrutamentoManager";
import CandidaturasManager from "./CandidaturasManager";
import HomeEditor from "./HomeEditor";
import ServicesEditor from "./ServicesEditor";
import AboutEditor from "./AboutEditor";
import SettingsManager from "./SettingsManager";

function AdminLayout({ children, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { path: "/admin/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/admin/galeria", icon: Image, label: "Galeria de Fotos" },
    { path: "/admin/home", icon: FileText, label: "Página Inicial" },
    { path: "/admin/servicos", icon: Briefcase, label: "Serviços" },
    { path: "/admin/sobre", icon: Users, label: "Sobre Nós" },
    { path: "/admin/recrutamento", icon: Mail, label: "Recrutamento" },
    { path: "/admin/candidaturas", icon: Users, label: "Candidaturas" },
    { path: "/admin/configuracoes", icon: Settings, label: "Configurações" },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${!sidebarOpen ? "collapsed" : ""}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-logo">
            <span className="logo-icon">⚖️</span>
            {sidebarOpen && <span>Admin</span>}
          </h2>
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-link logout" onClick={onLogout}>
            <LogOut size={20} />
            {sidebarOpen && <span>Sair</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-content">{children}</div>
      </main>
    </div>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (token === "authenticated") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (password) => {
    // Senha padrão: admin123 (pode ser alterada nas configurações)
    if (password === "admin123") {
      localStorage.setItem("admin_token", "authenticated");
      setIsAuthenticated(true);
      navigate("/admin/dashboard");
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    setIsAuthenticated(false);
    navigate("/admin");
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <AdminLayout onLogout={handleLogout}>
      <Routes>
        <Route path="dashboard" element={<DashboardOverview />} />
        <Route path="galeria" element={<GalleryManager />} />
        <Route path="home" element={<HomeEditor />} />
        <Route path="servicos" element={<ServicesEditor />} />
        <Route path="sobre" element={<AboutEditor />} />
        <Route path="recrutamento" element={<RecrutamentoManager />} />
        <Route path="candidaturas" element={<CandidaturasManager />} />
        <Route path="configuracoes" element={<SettingsManager />} />
        <Route path="/" element={<DashboardOverview />} />
      </Routes>
    </AdminLayout>
  );
}
