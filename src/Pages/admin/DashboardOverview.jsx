// DashboardOverview.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Briefcase,
  Image,
  Mail,
  TrendingUp,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import "./DashboardOveriew.css";

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    totalCandidaturas: 0,
    pendingCandidaturas: 0,
    approvedCandidaturas: 0,
    rejectedCandidaturas: 0,
    totalGaleria: 0,
    totalServicos: 0,
    visitsToday: 0,
  });

  useEffect(() => {
    // Carregar dados do localStorage
    const candidaturas = JSON.parse(
      localStorage.getItem("candidaturas") || "[]",
    );
    const galeria = JSON.parse(localStorage.getItem("galeria_fotos") || "[]");
    const servicos = JSON.parse(
      localStorage.getItem("servicos_content") || "[]",
    );

    setStats({
      totalCandidaturas: candidaturas.length,
      pendingCandidaturas: candidaturas.filter((c) => c.status === "pending")
        .length,
      approvedCandidaturas: candidaturas.filter((c) => c.status === "approved")
        .length,
      rejectedCandidaturas: candidaturas.filter((c) => c.status === "rejected")
        .length,
      totalGaleria: galeria.length,
      totalServicos: servicos.length || 8,
      visitsToday: Math.floor(Math.random() * 50) + 20,
    });
  }, []);

  const quickActions = [
    {
      icon: Image,
      label: "Adicionar Foto",
      color: "#8b5cf6",
      path: "/admin/galeria",
    },
    {
      icon: Briefcase,
      label: "Editar Serviços",
      color: "#3b82f6",
      path: "/admin/servicos",
    },
    {
      icon: Mail,
      label: "Ver Candidaturas",
      color: "#10b981",
      path: "/admin/candidaturas",
    },
    {
      icon: Users,
      label: "Editar Sobre",
      color: "#f59e0b",
      path: "/admin/sobre",
    },
  ];

  return (
    <div className="dashboard-overview">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Bem-vindo ao painel administrativo da Fulano Advocacia</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="stat-icon" style={{ background: "#3b82f6" }}>
            <Mail size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.totalCandidaturas}</h3>
            <p>Total de Candidaturas</p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="stat-icon" style={{ background: "#10b981" }}>
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.pendingCandidaturas}</h3>
            <p>Pendentes</p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="stat-icon" style={{ background: "#8b5cf6" }}>
            <Image size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.totalGaleria}</h3>
            <p>Fotos na Galeria</p>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="stat-icon" style={{ background: "#f59e0b" }}>
            <Eye size={24} />
          </div>
          <div className="stat-info">
            <h3>{stats.visitsToday}</h3>
            <p>Visitas Hoje</p>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>Ações Rápidas</h2>
        <div className="actions-grid">
          {quickActions.map((action, i) => (
            <motion.a
              key={action.label}
              href={action.path}
              className="action-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="action-icon" style={{ background: action.color }}>
                <action.icon size={24} />
              </div>
              <span>{action.label}</span>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Recent Candidaturas */}
      <div className="recent-candidaturas">
        <h2>Últimas Candidaturas</h2>
        <RecentCandidaturasList />
      </div>
    </div>
  );
}

function RecentCandidaturasList() {
  const [candidaturas, setCandidaturas] = useState([]);

  useEffect(() => {
    const allCandidaturas = JSON.parse(
      localStorage.getItem("candidaturas") || "[]",
    );
    setCandidaturas(allCandidaturas.slice(-5).reverse());
  }, []);

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { label: "Pendente", class: "status-pending", icon: Clock },
      approved: {
        label: "Aprovada",
        class: "status-approved",
        icon: CheckCircle,
      },
      rejected: { label: "Rejeitada", class: "status-rejected", icon: XCircle },
    };
    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;
    return (
      <span className={`status-badge ${config.class}`}>
        <Icon size={12} />
        {config.label}
      </span>
    );
  };

  return (
    <div className="candidaturas-table">
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Posição</th>
            <th>Data</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {candidaturas.length === 0 ? (
            <tr>
              <td colSpan="5" className="no-data">
                Nenhuma candidatura recebida
              </td>
            </tr>
          ) : (
            candidaturas.map((cand, i) => (
              <tr key={i}>
                <td>{cand.name}</td>
                <td>{cand.email}</td>
                <td>{cand.position}</td>
                <td>{new Date(cand.date).toLocaleDateString("pt-PT")}</td>
                <td>{getStatusBadge(cand.status)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
