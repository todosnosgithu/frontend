// ServicesEditor.jsx
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Save, Plus, Trash2, Edit2, X, Eye, Check } from "lucide-react";
import "./ServicesEditor.css";

export default function ServicesEditor() {
  const [services, setServices] = useState([]);
  const [editingService, setEditingService] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    content: "",
    subtitles: "",
    subtitle: "",
    pontos: [],
    ponto: []
  });
  const [newPonto, setNewPonto] = useState("");
  const [newPonto2, setNewPonto2] = useState("");
  const [saveStatus, setSaveStatus] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("servicos_content");
    if (saved) {
      setServices(JSON.parse(saved));
    } else {
      // Dados padrão
      const defaultServices = [
        {
          id: "trabalho",
          title: "Direito do Trabalho",
          content: "Atuamos na defesa de trabalhadores e empresas em questões trabalhistas, assegurando direitos e promovendo soluções justas e equilibradas.",
          subtitles: "Defesa dos Trabalhadores",
          pontos: [
            "Garantia de direitos básicos: salários, férias, 13º, horas extras, descanso semanal remunerado.",
            "Proteção contra abusos: casos de assédio moral ou sexual, discriminação, despedimento sem justa causa",
            "Segurança no ambiente laboral: acompanhamento em acidentes de trabalho, doenças ocupacionais e indenizações",
            "Negociação coletiva: apoio em acordos sindicais e convenções que assegurem melhores condições de trabalho."
          ],
          subtitle: "Defesa de Empresas",
          ponto: [
            "Consultoria preventiva: elaboração de contratos de trabalho claros e adequados à legislação.",
            "Gestão de riscos: orientação para evitar passivos trabalhistas e reduzir litígios.",
            "Treinamento interno: implementação de políticas de compliance e boas práticas de RH.",
            "Assessoria em contratos de trabalho e políticas internas"
          ]
        },
        {
          id: "civil",
          title: "Direito Civil",
          content: "Resolução de conflitos e contratos, assegurando justiça e equilíbrio nas relações entre pessoas e instituições.",
          subtitles: "Áreas de Atuação",
          pontos: [
            "Elaboração e revisão de contratos",
            "Ações de responsabilidade civil",
            "Indenizações por danos materiais e morais",
            "Assessoria em questões patrimoniais"
          ],
          subtitle: "Benefícios",
          ponto: [
            "Segurança jurídica nas relações contratuais",
            "Proteção dos direitos do cidadão",
            "Resolução eficiente de conflitos"
          ]
        }
      ];
      setServices(defaultServices);
      localStorage.setItem("servicos_content", JSON.stringify(defaultServices));
    }
  }, []);

  const saveServices = () => {
    localStorage.setItem("servicos_content", JSON.stringify(services));
    setSaveStatus("Serviços guardados com sucesso!");
    setTimeout(() => setSaveStatus(""), 3000);
  };

  const addPonto = () => {
    if (newPonto.trim()) {
      setFormData({
        ...formData,
        pontos: [...formData.pontos, newPonto.trim()]
      });
      setNewPonto("");
    }
  };

  const removePonto = (index) => {
    setFormData({
      ...formData,
      pontos: formData.pontos.filter((_, i) => i !== index)
    });
  };

  const addPonto2 = () => {
    if (newPonto2.trim()) {
      setFormData({
        ...formData,
        ponto: [...formData.ponto, newPonto2.trim()]
      });
      setNewPonto2("");
    }
  };

  const removePonto2 = (index) => {
    setFormData({
      ...formData,
      ponto: formData.ponto.filter((_, i) => i !== index)
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingService) {
      const updated = services.map(s => 
        s.id === editingService.id ? { ...formData, id: s.id } : s
      );
      setServices(updated);
    } else {
      const newId = formData.title.toLowerCase().replace(/\s/g, "");
      setServices([...services, { ...formData, id: newId }]);
    }
    resetForm();
    saveServices();
  };

  const resetForm = () => {
    setFormData({
      id: "",
      title: "",
      content: "",
      subtitles: "",
      subtitle: "",
      pontos: [],
      ponto: []
    });
    setEditingService(null);
    setShowForm(false);
  };

  const editService = (service) => {
    setEditingService(service);
    setFormData({
      id: service.id,
      title: service.title,
      content: service.content,
      subtitles: service.subtitles || "",
      subtitle: service.subtitle || "",
      pontos: service.pontos || [],
      ponto: service.ponto || []
    });
    setShowForm(true);
  };

  const deleteService = (id) => {
    if (window.confirm("Tem certeza que deseja eliminar este serviço?")) {
      const filtered = services.filter(s => s.id !== id);
      setServices(filtered);
      saveServices();
    }
  };

  return (
    <div className="services-editor">
      <div className="editor-header">
        <h1>Serviços</h1>
        <p>Gerencie as páginas de serviços e áreas de atuação</p>
      </div>

      {saveStatus && <div className="save-notification">{saveStatus}</div>}

      <div className="services-actions">
        <button className="add-btn" onClick={() => setShowForm(true)}>
          <Plus size={18} />
          Novo Serviço
        </button>
        <button className="save-all-btn" onClick={saveServices}>
          <Save size={18} />
          Guardar Todos
        </button>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            className="service-form-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="modal-overlay" onClick={resetForm} />
            <div className="service-form">
              <div className="form-header">
                <h3>{editingService ? "Editar Serviço" : "Novo Serviço"}</h3>
                <button onClick={resetForm}>
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Título do Serviço</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Descrição Principal</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    rows={3}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Subtítulo (Primeira Secção)</label>
                  <input
                    type="text"
                    value={formData.subtitles}
                    onChange={(e) => setFormData({ ...formData, subtitles: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Lista de Pontos (Secção 1)</label>
                  <div className="pontos-input">
                    <input
                      type="text"
                      value={newPonto}
                      onChange={(e) => setNewPonto(e.target.value)}
                      placeholder="Adicionar ponto..."
                      onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addPonto())}
                    />
                    <button type="button" onClick={addPonto}>
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="pontos-list">
                    {formData.pontos.map((p, i) => (
                      <span key={i} className="ponto-tag">
                        {p}
                        <button type="button" onClick={() => removePonto(i)}>
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Subtítulo (Segunda Secção)</label>
                  <input
                    type="text"
                    value={formData.subtitle}
                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Lista de Pontos (Secção 2)</label>
                  <div className="pontos-input">
                    <input
                      type="text"
                      value={newPonto2}
                      onChange={(e) => setNewPonto2(e.target.value)}
                      placeholder="Adicionar ponto..."
                      onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addPonto2())}
                    />
                    <button type="button" onClick={addPonto2}>
                      <Plus size={16} />
                    </button>
                  </div>
                  <div className="pontos-list">
                    {formData.ponto.map((p, i) => (
                      <span key={i} className="ponto-tag">
                        {p}
                        <button type="button" onClick={() => removePonto2(i)}>
                          <X size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" className="cancel-btn" onClick={resetForm}>
                    Cancelar
                  </button>
                  <button type="submit" className="submit-btn">
                    {editingService ? "Guardar Alterações" : "Criar Serviço"}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="services-list">
        <div className="services-grid">
          {services.map((service) => (
            <motion.div
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
            >
              <div className="service-card-header">
                <h3>{service.title}</h3>
                <div className="service-card-actions">
                  <button onClick={() => editService(service)}>
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => deleteService(service.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <p className="service-preview">{service.content.substring(0, 100)}...</p>
              <div className="service-stats">
                <span>📋 {service.pontos?.length || 0} pontos</span>
                <span>📌 {service.ponto?.length || 0} pontos</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}