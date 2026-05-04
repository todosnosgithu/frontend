import { motion } from "framer-motion";
import "./Area.css"

import {
  Scale,
  Building2,
  Globe,
  Shield,
  FileText,
  Users,
} from "lucide-react";

const areas = [
  {
    icon: Scale,
    title: "Contencioso Civil",
    desc: "Representação estratégica em litígios complexos de âmbito nacional e internacional.",
  },
  {
    icon: Building2,
    title: "Direito Comercial",
    desc: "Assessoria integral a empresas, desde a constituição ao crescimento sustentável.",
  },
  {
    icon: Globe,
    title: "Direito Internacional",
    desc: "Operações transfronteiriças, arbitragem e regulação do comércio global.",
  },
  {
    icon: Shield,
    title: "Propriedade Intelectual",
    desc: "Proteção de marcas, patentes e direitos autorais em todas as jurisdições.",
  },
  {
    icon: FileText,
    title: "Direito Fiscal",
    desc: "Planeamento fiscal e contencioso tributário com rigor técnico.",
  },
  {
    icon: Users,
    title: "Direito Laboral",
    desc: "Relações de trabalho, reestruturações e negociação coletiva.",
  },
];

export default function Area() {
  return (
    <section className="practice">
      <p className="detalhes">Área de Prática</p>
      
      <div className="practice-grid">
        {areas.map((area, i) => (
          <motion.div
            key={area.title}
            className="practice-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            <area.icon className="practice-icon" size={30} strokeWidth={1.2} />

            <h3>{area.title}</h3>
            <p>{area.desc}</p>
          </motion.div>
        ))}
      </div>

    </section>
  );
}