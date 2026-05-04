import { motion } from "framer-motion";
import "./Stats.css";

const stats = [
  { value: "+10", label: "Anos de Experiência" },
  { value: "+100", label: "Casos Resolvidos" },
  { value: "90%", label: "Taxa de Sucesso" },
  { value: "+10", label: "Advogados Especializados" },
];

export default function StatsSection() {
  return (
    <section className="stats-section">
      <div className="stats-container">

        <div className="stats-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}