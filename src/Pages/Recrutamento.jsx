import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import JourneyMap from "./Componentes/JourneyMap";
import "./Recrutamento.css";

const recruitImage =
  "https://media.base44.com/images/public/69f7c0cb74412364a8191f75/e0077a643_generated_366188cf.png";

const benefits = [
  "Mentoria personalizada por sócios seniores",
  "Programa de formação contínua certificado",
  "Projetos internacionais desde o primeiro ano",
  "Plano de carreira transparente e meritocrático",
  "Acesso a tecnologia jurídica de ponta",
  "Equilíbrio entre vida pessoal e profissional",
];

export default function Recrutamento() {
  return (
    <div className="recrutamento">
      {/* <VerticalMeridian /> */}

      <section className="recruit-section">

        {/* LEFT FIXO */}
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

            <Link to="/contacto" className="recruit-btn">
              Candidatar-se
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        {/* RIGHT SCROLL */}
        <div className="recruit-right">

          {/* IMAGE */}
          <div className="recruit-image">
            <img src={recruitImage} alt="Recrutamento" />
          </div>

          {/* BENEFITS */}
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

          {/* JOURNEY */}
          <div className="recruit-journey">
            <h2>
              Percurso <span>do Candidato</span>
            </h2>

            <JourneyMap/>
          </div>

        </div>
      </section>
    </div>
  );
}