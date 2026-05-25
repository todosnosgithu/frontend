// src/Recrutamento.jsx - Versão atualizada com notificação de vagas
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Bell, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useSiteData } from "./context/SiteDataContext";
import JourneyMap from "./Componentes/JourneyMap";
import "./Recrutamento.css";

const recruitImage = "https://media.base44.com/images/public/69f7c0cb74412364a8191f75/e0077a643_generated_366188cf.png";

const defaultBenefits = [
  "Mentoria personalizada por sócios seniores",
  "Programa de formação contínua certificado",
  "Projetos internacionais desde o primeiro ano",
  "Plano de carreira transparente e meritocrático",
  "Acesso a tecnologia jurídica de ponta",
  "Equilíbrio entre vida pessoal e profissional",
];

export default function Recrutamento() {
  const { siteData } = useSiteData();
  const [showNotification, setShowNotification] = useState(false);
  const [dismissedVagas, setDismissedVagas] = useState([]);

  const positions = siteData.recrutamento || [];
  const activePositions = positions.filter(p => p.active !== false);
  const hasVagas = activePositions.length > 0;

  // Verificar se há novas vagas desde a última visita
  useEffect(() => {
    const lastVisit = localStorage.getItem("last_recrutamento_visit");
    const vagasIds = activePositions.map(p => p.id).join(",");
    const dismissed = JSON.parse(localStorage.getItem("dismissed_vagas") || "[]");
    setDismissedVagas(dismissed);

    // Mostrar notificação se houver vagas e não tiverem sido dispensadas
    if (hasVagas && (!lastVisit || lastVisit !== vagasIds)) {
      const isDismissed = dismissed.includes(vagasIds);
      if (!isDismissed) {
        setShowNotification(true);
      }
    }
  }, [activePositions, hasVagas]);

  const dismissNotification = () => {
    const vagasIds = activePositions.map(p => p.id).join(",");
    const newDismissed = [...dismissedVagas, vagasIds];
    localStorage.setItem("dismissed_vagas", JSON.stringify(newDismissed));
    localStorage.setItem("last_recrutamento_visit", vagasIds);
    setShowNotification(false);
  };

  const benefits = siteData.recrutamentoBenefits || defaultBenefits;

  return (
    <div className="recrutamento">
      {/* Notificação de vagas disponíveis */}
      {showNotification && hasVagas && (
        <motion.div 
          className="vagas-notification"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
        >
          <div className="notification-content">
            <Bell size={20} />
            <div className="notification-text">
              <strong>{activePositions.length} vaga(s) disponível(eis)!</strong>
              <p>Novas oportunidades para fazer parte da nossa equipa.</p>
            </div>
            <Link to="#vagas" className="notification-btn" onClick={dismissNotification}>
              Ver Vagas
            </Link>
            <button className="notification-close" onClick={dismissNotification}>
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}

      <section className="recruit-section">
        <div className="recruit-left">
          <motion.div
            className="recruit-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="detalhes">Recrutamento</p>
            <h1 className="recruit-title">
              O FUTURO <br />
              <span>DA ADVOCACIA</span>
            </h1>
            <p className="recruit-text">
              Procuramos mentes brilhantes que partilhem a nossa paixão pelo
              rigor jurídico e pela inovação.
            </p>
            <Link to="/Candidatar" className="recruit-btn">
              Candidatar-se
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        <div className="recruit-right">
          <div className="recruit-image">
            <img src={recruitImage} alt="Recrutamento" />
          </div>

          {/* Secção de Vagas Disponíveis */}
          {hasVagas && (
            <div className="recruit-vagas" id="vagas">
              <h2>
                Vagas <span>Disponíveis</span>
              </h2>
              <div className="vagas-list">
                {activePositions.map((pos, i) => (
                  <motion.div
                    key={pos.id}
                    className="vaga-card"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <h3>{pos.title}</h3>
                    <p>{pos.description?.substring(0, 120)}...</p>
                    <div className="vaga-meta">
                      <span>📍 {pos.location || "Luanda, Angola"}</span>
                      <span>⏰ {pos.type || "Tempo Integral"}</span>
                    </div>
                    <Link to="/Candidatar" className="vaga-link">
                      Candidatar-se →
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          <div className="recruit-benefits">
            <h2>
              Porquê <span>juntar-se a nós</span>
            </h2>
            <div className="benefits-list">
              {benefits.map((b, i) => (
                <motion.div
                  key={i}
                  className="benefit-item"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                >
                  <span className="benefit-number">{`0${i + 1}`}</span>
                  <span className="benefit-text">{b}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="recruit-journey">
            <h2>
              Percurso <span>do Candidato</span>
            </h2>
            <JourneyMap />
          </div>
        </div>
      </section>
    </div>
  );
}