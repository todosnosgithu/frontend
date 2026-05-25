// RecrutamentoManager.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Save, Plus, Trash2, Edit, Eye, X } from "lucide-react";
import "./RecrutamentoManager.css";

export default function RecrutamentoManager() {
  const [positions, setPositions] = useState([]);
  const [editingPosition, setEditingPosition] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    requirements: [],
    location: "Luanda, Angola",
    type: "Tempo Integral",
  });
  const [newRequirement, setNewRequirement] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("recrutamento_positions") || "[]");
    if (stored.length === 0) {
      // Dados iniciais
      const defaultPositions = [
        {
          id: 1,
          title: "Advogado Júnior - Direito Civil",
          description: "Procuramos um advogado júnior para integrar a nossa equipa de Direito Civil...",
          requirements: ["Licenciatura em Direito", "Inscrição na OA", "Experiência mínima de 1 ano"],
          location: "Luanda, Angola",
          type: "Tempo Integral",
          active: true,
        },
        {
          id: 2,
          title: "Estagiário de Direito",
          description: "Oportunidade para recém-licenciados interessados em iniciar carreira na advocacia...",
          requirements: ["Recém-licenciado em Direito", "Média final ≥ 14 valores", "Boa capacidade de comunicação"],
          location: "Luanda, Angola",
          type: "Estágio",
          active: true,
        },
      ];
      setPositions(defaultPositions);
      localStorage.setItem("recrutamento_positions", JSON.stringify(defaultPositions));
    } else {
      setPositions(stored);
    }
  }, []);

  const savePositions = (newPositions) => {
    setPositions(newPositions);
    localStorage.setItem("recrutamento_positions", JSON.stringify(newPositions));
  };

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setFormData({
        ...formData,
        requirements: [...formData.requirements, newRequirement.trim()],
      });
      setNewRequirement("");
    }
  };

  const removeRequirement = (index) => {
    setFormData({
      ...formData,
      requirements: formData.requirements.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingPosition) {
      const updated = positions.map((p) =>
        p.id === editingPosition.id ? { ...formData, id: p.id } : p
      );
      savePositions(updated);
    } else {
      const newPosition = {
        ...formData,
        id: Date.now(),
        active: true,
      };
      savePositions([...positions, newPosition]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      requirements: [],
      location: "Luanda, Angola",
      type: "Tempo Integral",
    });
    setEditingPosition(null);
    setShowForm(false);
  };

  const editPosition = (position) => {
    setEditingPosition(position);
    setFormData({
      title: position.title,
      description: position.description,
      requirements: [...position.requirements],
      location: position.location,
      type: position.type,
    });
    setShowForm(true);
  };

  const deletePosition = (id) => {
    if (window.confirm("Tem certeza que deseja eliminar esta vaga?")) {
      const filtered = positions.filter((p) => p.id !== id);
      savePositions(filtered);
    }
  };

  const toggleActive = (id) => {
    const updated = positions.map((p) =>
      p.id === id ? { ...p, active: !p.active } : p
    );
    savePositions(updated);
  };

  return (
    <div className="recrutamento-manager">
      <div className="manager-header">
        <h1>Recrutamento</h1>
        <p>Gerencie as vagas de emprego disponíveis no site</p>
      </div>

      <div className="recrutamento-actions">
        <button className="add-btn" onClick={() => setShowForm(true)}>
          <Plus size={18} />
          Nova Vaga
        </button>
      </div>

      {/* Formulário */}
      {showForm && (
        <motion.div
          className="position-form"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="form-header">
            <h3>{editingPosition ? "Editar Vaga" : "Nova Vaga"}</h3>
            <button className="close-form" onClick={resetForm}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Título da Vaga</label>
              <input                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Descrição</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                required
              />
            </div>

            <div className="form-group">
              <label>Requisitos</label>
              <div className="requirements-input">
                <input
                  type="text"
                  value={newRequirement}
                  onChange={(e) => setNewRequirement(e.target.value)}
                  placeholder="Adicionar requisito..."
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addRequirement())}
                />
                <button type="button" onClick={addRequirement}>
                  <Plus size={16} />
                </button>
              </div>
              <div className="requirements-list">
                {formData.requirements.map((req, i) => (
                  <span key={i} className="requirement-tag">
                    {req}
                    <button type="button" onClick={() => removeRequirement(i)}>
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Localização</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Tipo</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                >
                  <option>Tempo Integral</option>
                  <option>Meio Período</option>
                  <option>Estágio</option>
                  <option>Remoto</option>
                </select>
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={resetForm}>
                Cancelar
              </button>
              <button type="submit" className="save-btn">
                <Save size={16} />
                {editingPosition ? "Guardar Alterações" : "Publicar Vaga"}
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Lista de Vagas */}
      <div className="positions-list">
        {positions.map((position) => (
          <motion.div
            key={position.id}
            className={`position-card ${!position.active ? "inactive" : ""}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="position-header">
              <div className="position-title">
                <h3>{position.title}</h3>
                <span className={`position-badge ${position.type.toLowerCase().replace(" ", "-")}`}>
                  {position.type}
                </span>
              </div>
              <div className="position-actions">
                <button className="toggle-active" onClick={() => toggleActive(position.id)}>
                  {position.active ? "Ativa" : "Inativa"}
                </button>
                <button className="edit-btn" onClick={() => editPosition(position)}>
                  <Edit size={16} />
                </button>
                <button className="delete-btn" onClick={() => deletePosition(position.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p className="position-desc">{position.description}</p>
            <div className="position-requirements">
              <strong>Requisitos:</strong>
              <ul>
                {position.requirements.map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </div>
            <div className="position-footer">
              <span>📍 {position.location}</span>
            </div>
          </motion.div>
        ))}

        {positions.length === 0 && (
          <div className="empty-positions">
            <p>Nenhuma vaga publicada</p>
            <button onClick={() => setShowForm(true)}>Criar primeira vaga</button>
          </div>
        )}
      </div>
    </div>
  );
}