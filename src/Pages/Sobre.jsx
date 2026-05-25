// src/Sobre.jsx - Versão atualizada
import { motion } from "framer-motion";
import { useSiteData } from "./context/SiteDataContext";
import Timeline from "./Componentes/Timeline";
import Toggles from "./Componentes/Toggles";
import "./Sobre.css";

const aboutImage = "https://media.base44.com/images/public/69f7c0cb74412364a8191f75/36b0ede1d_generated_8b1cef3b.png";

export default function Sobre() {
  const { siteData } = useSiteData();
  const aboutContent = siteData.about;

  const heroData = aboutContent?.hero || {
    title: "O MOTOR",
    highlight: "INTELECTUAL",
    description: "Fundada em 2005, a Fulano Advocacia construiu a sua reputação através de um compromisso inabalável com a excelência e a inovação no exercício da advocacia."
  };

  const valores = aboutContent?.valores || [
    { title: "Rigor", desc: "Cada argumento é construído com precisão cirúrgica." },
    { title: "Integridade", desc: "Transparência absoluta e ética profissional." },
    { title: "Inovação", desc: "Tecnologia para uma advocacia moderna." }
  ];

  return (
    <div className="sobre">
      <section className="sobre-hero">
        <motion.div
          className="sobre-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="detalhes">Sobre Nós</p>
          <h1 className="sobre-title">
            {heroData.title} <br />
            <span>{heroData.highlight}</span>
          </h1>
          <p className="sobre-desc">{heroData.description}</p>
        </motion.div>
      </section>

      <section className="sobre-image-section">
        <motion.div
          className="sobre-image-wrapper"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img src={aboutImage} alt="Sobre" />
        </motion.div>
      </section>

      <section className="sobre-filosofia">
        <p className="detalhes">Filosofia</p>
        <Toggles />
      </section>

      <section className="sobre-timeline">
        <p className="detalhes">A Nossa Historia</p>
        <h2 className="timeline-title">
          Marcos <span>que definem</span>
        </h2>
        <Timeline />
      </section>

      <section className="sobre-valores">
        <div className="valores-grid">
          {valores.map((v, i) => (
            <motion.div
              key={v.title}
              className="valor-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <span className="valor-num">{`0${i + 1}`}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}