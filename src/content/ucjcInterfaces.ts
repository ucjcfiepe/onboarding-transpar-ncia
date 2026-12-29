export type InterfaceEntityId = "sesi" | "senai" | "fiepe-iel";

export type InterfaceAreaIcon =
  | "engineering"
  | "education"
  | "health"
  | "supplies"
  | "innovation"
  | "business"
  | "digital"
  | "partnership";

export interface InterfaceArea {
  id: string;
  cardName: string;
  panelName: string;
  icon: InterfaceAreaIcon;
  juridico: string[];
  compliance: string[];
}

export interface InterfaceEntity {
  id: InterfaceEntityId;
  label: string;
  defaultAreaId: string;
  areas: InterfaceArea[];
}

export const emptyComplianceMessage = "Sem demandas recorrentes identificadas.";

export const interfaceEntities: InterfaceEntity[] = [
  {
    id: "sesi",
    label: "SESI",
    defaultAreaId: "engenharia",
    areas: [
      {
        id: "engenharia",
        cardName: "Engenharia",
        panelName: "Engenharia",
        icon: "engineering",
        juridico: [
          "Termos aditivos",
          "Memorandos",
          "Consultas jurídicas",
          "Processos de seleção sem disputa",
        ],
        compliance: [],
      },
      {
        id: "diretoria-educacao",
        cardName: "Diretoria de Educação",
        panelName: "Diretoria de Educação",
        icon: "education",
        juridico: [
          "Consultas jurídicas",
          "Termos em geral",
          "Termos aditivos",
          "Processos de seleção sem disputa",
        ],
        compliance: ["Consultas"],
      },
      {
        id: "dssi",
        cardName: "DSSI",
        panelName: "DSSI — Diretoria de Saúde e Segurança na Indústria",
        icon: "health",
        juridico: [
          "Termos aditivos",
          "Consultas jurídicas",
          "Processos de seleção sem disputa",
          "Validação de termos de registro de preços",
        ],
        compliance: [],
      },
      {
        id: "suprimentos",
        cardName: "Suprimentos",
        panelName: "Suprimentos",
        icon: "supplies",
        juridico: [
          "Análise de fase interna",
          "Termos aditivos",
          "Validação de termos de registro de preços",
          "Termos de apostilamento",
        ],
        compliance: ["Consultas"],
      },
    ],
  },
  {
    id: "senai",
    label: "SENAI",
    defaultAreaId: "dit",
    areas: [
      {
        id: "engenharia",
        cardName: "Engenharia",
        panelName: "Engenharia",
        icon: "engineering",
        juridico: [
          "Termos aditivos",
          "Consultas jurídicas",
          "Memorandos",
          "Validação de termos de registro de preços",
        ],
        compliance: [],
      },
      {
        id: "diretoria-educacao",
        cardName: "Diretoria de Educação",
        panelName: "Diretoria de Educação",
        icon: "education",
        juridico: [
          "Termos aditivos",
          "Consultas jurídicas",
          "Termos de cooperação técnica",
          "Contratos de natureza civil",
        ],
        compliance: ["Consultas", "Due diligence de clientes"],
      },
      {
        id: "dit",
        cardName: "DIT",
        panelName: "DIT — Diretoria de Inovação e Tecnologia",
        icon: "innovation",
        juridico: [
          "Termos aditivos",
          "Termos de referência",
          "Consultas jurídicas",
          "Acordos de confidencialidade",
        ],
        compliance: ["Due diligence de clientes", "Análise de conflito de interesses"],
      },
      {
        id: "gsn",
        cardName: "GSN",
        panelName: "GSN — Gerência de Suporte ao Negócio",
        icon: "business",
        juridico: [
          "Análise de fase interna",
          "Processos de seleção sem disputa",
          "Validação de termos de registro de preços",
          "Termos aditivos",
        ],
        compliance: ["Consultas"],
      },
    ],
  },
  {
    id: "fiepe-iel",
    label: "FIEPE / IEL",
    defaultAreaId: "gerencia-suporte-negocio",
    areas: [
      {
        id: "gerencia-suporte-negocio",
        cardName: "Gerência de Suporte ao Negócio",
        panelName: "Gerência de Suporte ao Negócio",
        icon: "business",
        juridico: ["Contratos", "Consultas jurídicas", "Termos aditivos", "Inexigibilidade"],
        compliance: ["Consultas"],
      },
      {
        id: "transformacao-digital",
        cardName: "Transformação Digital",
        panelName: "Transformação Digital",
        icon: "digital",
        juridico: ["Consultas jurídicas", "Termos aditivos"],
        compliance: [],
      },
      {
        id: "iel-negocios",
        cardName: "IEL Negócios",
        panelName: "IEL Negócios",
        icon: "partnership",
        juridico: ["Consultas jurídicas", "Contratos", "Termos aditivos", "Termos em geral"],
        compliance: ["Consultas", "Due diligence de clientes"],
      },
    ],
  },
];
