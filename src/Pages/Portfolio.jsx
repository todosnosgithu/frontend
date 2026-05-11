import "./Portfolio.css";

function Portfolio() {
  return (
    <div className="portfolio-container">
      <section className="portfolio-section">
        {/* LADO ESQUERDO */}
        <div className="portfolio-left">
          <div>
            <h1 className="portfolio-title">
              Bem-vindo à <span>JD Advocacia</span>
            </h1>
            <p className="portfolio-text">
              Explore nossos projetos e soluções jurídicas. Cada trabalho
              reflete dedicação e compromisso para atender às necessidades dos
              nossos clientes.
            </p>
            <a href="/contacto" className="recruit-btn">
              Entre em contato
            </a>
          </div>
        </div>

        {/* LADO DIREITO - GALERIA */}
        <div className="portfolio-right">
          <div className="portfolio-gallery">
            <div className="portfolio-image">
              <img src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=80" alt="Advocacia 1" />
            </div>
            <div className="portfolio-image">
              <img src="https://images.unsplash.com/photo-1589820296154-3c6f3b3b5a3d?auto=format&fit=crop&w=800&q=80" alt="Advocacia 2" />
            </div>
            <div className="portfolio-image">
              <img src="https://images.unsplash.com/photo-1521791136064-7986c2923216?auto=format&fit=crop&w=800&q=80" alt="Advocacia 3" />
            </div>
            <div className="portfolio-image">
              <img src="https://images.unsplash.com/photo-1589578594247-581d5071bbbb?auto=format&fit=crop&w=800&q=80" alt="Advocacia 4" />
            </div>
            <div className="portfolio-image">
              <img src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80" alt="Advocacia 5" />
            </div>
            <div className="portfolio-image">
              <img src="https://images.unsplash.com/photo-1423592707957-3b212afa6733?auto=format&fit=crop&w=800&q=80" alt="Advocacia 6" />
            </div>
          </div>
        </div>
      </section>

      {/* JORNADA */}
      <section className="portfolio-journey">
        <h2>Nossa Jornada <span>de inovação</span></h2>
        <p>
          Desde a fundação, buscamos oferecer soluções jurídicas que
          transformam negócios e aproximam pessoas. Nossa missão é evoluir junto
          com você.
        </p>
      </section>
    </div>
  );
}

export default Portfolio;
