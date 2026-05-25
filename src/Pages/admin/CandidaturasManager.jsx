// CandidaturasManager.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  XCircle,
  Eye,
  Download,
  Trash2,
  Mail,
  Clock,
  Search,
  Filter,
} from "lucide-react";
import "./CandidaturasManager.css";

export default function CandidaturasManager() {
  const [candidaturas, setCandidaturas] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedCandidatura, setSelectedCandidatura] = useState(null);

  useEffect(() => {
    loadCandidaturas();
  }, []);

  const loadCandidaturas = () => {
    const stored = JSON.parse(localStorage.getItem("candidaturas") || "[]");
    setCandidaturas(stored.sort((a, b) => new Date(b.date) - new Date(a.date)));
  };

  const saveCandidaturas = (newCandidaturas) => {
    localStorage.setItem("candidaturas", JSON.stringify(newCandidaturas));
    setCandidaturas(newCandidaturas);
  };

  const updateStatus = (id, status) => {
    const updated = candidaturas.map((c) =>
      c.id === id ? { ...c, status } : c
    );
    saveCandidaturas(updated);
  };

  const deleteCandidatura = (id) => {
    if (window.confirm("Tem certeza que deseja eliminar esta candidatura?")) {
      const filtered = candidaturas.filter((c) => c.id !== id);
      saveCandidaturas(filtered);
      setSelectedCandidatura(null);
    }
  };

  const downloadCV = (cvData, name) => {
    const link = document.createElement("a");
    link.href = cvData;
    link.download = `CV_${name.replace(/\s/g, "_")}.pdf`;
    link.click();
  };

  const getStatusBadge = (status) => {
    const config = {
      pending: { label: "Pendente", class: "status-pending", icon: Clock },
      approved: { label: "Aprovada", class: "status-approved", icon: CheckCircle },
      rejected: { label: "Rejeitada", class: "status-rejected", icon: XCircle },
    };
    const item = config[status] || config.pending;
    const Icon = item.icon;
    return (
      <span className={`status-badge ${item.class}`}>
        <Icon size={12} />
        {item.label}
      </span>
    );
  };

  const filteredCandidaturas = candidaturas.filter((c) => {
    if (filter !== "all" && c.status !== filter) return false;
    if (search) {
      const searchLower = search.toLowerCase();
      return (
        c.name.toLowerCase().includes(searchLower) ||
        c.email.toLowerCase().includes(searchLower) ||
        c.position.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });

  const stats = {
    total: candidaturas.length,
    pending: candidaturas.filter((c) => c.status === "pending").length,
    approved: candidaturas.filter((c) => c.status === "approved").length,
    rejected: candidaturas.filter((c) => c.status === "rejected").length,
  };

  return (
    <div className="candidaturas-manager">
      <div className="manager-header">
        <h1>Candidaturas</h1>
        <p>Gerencie as candidaturas recebidas para recrutamento</p>
      </div>

      {/* Stats */}
      <div className="candidaturas-stats">
        <div className="stat-item total">
          <span className="stat-value">{stats.total}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-item pending">
          <span className="stat-value">{stats.pending}</span>
          <span className="stat-label">Pendentes</span>
        </div>
        <div className="stat-item approved">
          <span className="stat-value">{stats.approved}</span>
          <span className="stat-label">Aprovadas</span>
        </div>
        <div className="stat-item rejected">
          <span className="stat-value">{stats.rejected}</span>
          <span className="stat-label">Rejeitadas</span>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <div className="filter-buttons">
          <button
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            Todas
          </button>
          <button
            className={filter === "pending" ? "active" : ""}
            onClick={() => setFilter("pending")}
          >
            Pendentes
          </button>
          <button
            className={filter === "approved" ? "active" : ""}
            onClick={() => setFilter("approved")}
          >
            Aprovadas
          </button>
          <button
            className={filter === "rejected" ? "active" : ""}
            onClick={() => setFilter("rejected")}
          >
            Rejeitadas
          </button>
        </div>

        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Pesquisar por nome, email ou posição..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="candidaturas-table-container">
        <table className="candidaturas-table">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Email</th>
              <th>Posição</th>
              <th>Experiência</th>
              <th>Data</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredCandidaturas.length === 0 ? (
              <tr>
                <td colSpan="7" className="no-data">
                  Nenhuma candidatura encontrada
                </td>
              </tr>
            ) : (
              filteredCandidaturas.map((cand) => (
                <tr key={cand.id}>
                  <td>{cand.name}</td>
                  <td>{cand.email}</td>
                  <td>{cand.position}</td>
                  <td>{cand.experience} anos</td>
                  <td>{new Date(cand.date).toLocaleDateString("pt-PT")}</td>
                  <td>{getStatusBadge(cand.status)}</td>
                  <td className="actions-cell">
                    <button
                      className="action-btn view"
                      onClick={() => setSelectedCandidatura(cand)}
                      title="Ver detalhes"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className="action-btn download"
                      onClick={() => downloadCV(cand.cv, cand.name)}
                      title="Baixar CV"
                    >
                      <Download size={16} />
                    </button>
                    <button
                      className="action-btn delete"
                      onClick={() => deleteCandidatura(cand.id)}
                      title="Eliminar"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal de detalhes */}
      {selectedCandidatura && (
        <div className="modal-overlay" onClick={() => setSelectedCandidatura(null)}>
          <div className="modal-candidatura" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Detalhes da Candidatura</h2>
              <button onClick={() => setSelectedCandidatura(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="detail-group">
                <label>Nome Completo</label>
                <p>{selectedCandidatura.name}</p>
              </div>
              <div className="detail-group">
                <label>Email</label>
                <p>{selectedCandidatura.email}</p>
              </div>
              <div className="detail-group">
                <label>Telefone</label>
                <p>{selectedCandidatura.phone}</p>
              </div>
              <div className="detail-group">
                <label>Posição</label>
                <p>{selectedCandidatura.position}</p>
              </div>
              <div className="detail-group">
                <label>Anos de Experiência</label>
                <p>{selectedCandidatura.experience} anos</p>
              </div>
              <div className="detail-group">
                <label>Carta de Motivação</label>
                <p>{selectedCandidatura.motivation}</p>
              </div>
            </div>
            <div className="modal-actions">
              <button
                className="approve-btn"
                onClick={() => {
                  updateStatus(selectedCandidatura.id, "approved");
                  setSelectedCandidatura(null);
                }}
              >
                <CheckCircle size={16} />
                Aprovar
              </button>
              <button
                className="reject-btn"
                onClick={() => {
                  updateStatus(selectedCandidatura.id, "rejected");
                  setSelectedCandidatura(null);
                }}
              >
                <XCircle size={16} />
                Rejeitar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}