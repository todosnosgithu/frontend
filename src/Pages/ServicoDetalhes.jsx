// src/ServicoDetalhes.jsx - Versão atualizada
import { useParams } from "react-router-dom";
import { useSiteData } from "./context/SiteDataContext";
import "./ServicoDetalhe.css";

function ServicoDetalhes() {
  const { id } = useParams();
  const { siteData } = useSiteData();

  const servicos = siteData.services;
  const servico = servicos?.find(s => s.id === id);

  if (!servico) {
    return <p>Serviço não encontrado.</p>;
  }

  return (
    <div className="servico-detalhe">
      <div className="servico-detalhes">

        <h2>{servico.title}</h2>

        {servico.subtitles && <h3>{servico.subtitles}</h3>}
        <p>{servico.content}</p>

        {servico.pontos && servico.pontos.length > 0 && (
          <>
            <ul>
              {servico.pontos.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </>
        )}

        {servico.subtitle && <h3>{servico.subtitle}</h3>}

        {servico.ponto && servico.ponto.length > 0 && (
          <ul>
            {servico.ponto.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ServicoDetalhes;