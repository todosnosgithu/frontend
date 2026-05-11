import { useParams } from "react-router-dom";
import "./ServicoDetalhe.css";


const servicosData = {
  trabalho: {
    title: "Direito do Trabalho",
    content: "Atuamos na defesa de trabalhadores e empresas em questões trabalhistas, assegurando direitos e promovendo soluções justas e equilibradas.",
    subtitles:"Defesa dos Trabalhadores",
    pontos: [
      "Garantia de direitos básicos: salários, férias, 13º, horas extras, descanso semanal remunerado.",
      "Proteção contra abusos: casos de assédio moral ou sexual, discriminação, despedimento sem justa causa",
      "Segurança no ambiente laboral: acompanhamento em acidentes de trabalho, doenças ocupacionais e indenizações",
      "Negociação coletiva: apoio em acordos sindicais e convenções que assegurem melhores condições de trabalho."
      
    ],
    subtitle:"Defesa de Empresas",
    ponto: [
      "Consultoria preventiva: elaboração de contratos de trabalho claros e adequados à legislação.",
      "Gestão de riscos: orientação para evitar passivos trabalhistas e reduzir litígios.",
      "Treinamento interno: implementação de políticas de compliance e boas práticas de RH.Negociação de acordos e convenções coletivas",
      "Assessoria em contratos de trabalho e políticas internas"
    ]

  },
  civil: {
    title: "Direito Civil",
    content: "Resolução de conflitos e contratos, assegurando justiça e equilíbrio nas relações entre pessoas e instituições.",
    pontos: [
      "Elaboração e revisão de contratos",
      "Ações de responsabilidade civil",
      "Indenizações por danos materiais e morais",
      "Assessoria em questões patrimoniais"
    ]
  },
  penal: {
    title: "Direito Penal",
    content: "Assistência jurídica especializada em processos criminais, garantindo ampla defesa e respeito aos direitos fundamentais.",
    pontos: [
      "Defesa em processos criminais",
      "Acompanhamento em inquéritos policiais",
      "Recursos e medidas cautelares",
      "Consultoria preventiva em matéria penal"
    ]
  },
  empresarial: {
    title: "Direito Empresarial",
    content: "Consultoria para empresas em todas as fases, desde a constituição até o crescimento sustentável.",
    pontos: [
      "Constituição de sociedades",
      "Assessoria em fusões e aquisições",
      "Planejamento societário e tributário",
      "Gestão de contratos empresariais"
    ]
  },
  familia: {
    title: "Direito de Família",
    content: "Atendimento humanizado em questões familiares, buscando soluções equilibradas e respeitosas.",
    pontos: [
      "Divórcios e separações",
      "Guarda e regulamentação de visitas",
      "Ações de alimentos",
      "Inventários e partilhas"
    ]
  },
  imobiliario: {
    title: "Direito Imobiliário",
    content: "Assessoria completa em operações imobiliárias, garantindo segurança jurídica em cada transação.",
    pontos: [
      "Compra e venda de imóveis",
      "Regularização de propriedades",
      "Contratos de locação",
      "Assessoria em incorporações imobiliárias"
    ]
  },
  comercial: {
    title: "Direito Comercial",
    content: "Assessoria integral para negócios, desde a constituição até o crescimento sustentável.",
    pontos: [
      "Constituição de empresas comerciais",
      "Gestão de contratos mercantis",
      "Assessoria em operações de crédito",
      "Consultoria em comércio eletrônico"
    ]
  },
  internacional: {
    title: "Direito Internacional",
    content: "Atuação em operações transfronteiriças e comércio global, assegurando conformidade com normas internacionais.",
    pontos: [
      "Contratos internacionais",
      "Assessoria em importação e exportação",
      "Resolução de disputas internacionais",
      "Consultoria em investimentos estrangeiros"
    ]
  }
};

function ServicoDetalhes() {
  const { id } = useParams();
  const servico = servicosData[id];

  if (!servico) {
    return <p>Serviço não encontrado.</p>;
  }

  return (
    <div className="servico-detalhe">
      <h2>{servico.title}</h2>
      <h3>{servico.subtitles}</h3>
      <p>{servico.content}</p>
      <ul>
        {servico.pontos.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
      <h3>{servico.subtitle}</h3>
        <ul>
          {servico.ponto.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
    </div>
  );
}

export default ServicoDetalhes;
