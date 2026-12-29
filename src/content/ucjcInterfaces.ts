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
        juridico: ["Termos aditivos", "Memorandos", "Consultas jurídicas"],
        compliance: [],
      },
      {
        id: "diretoria-educacao",
        cardName: "Diretoria de Educação",
        panelName: "Diretoria de Educação",
        icon: "education",
        juridico: [
          "Consultas jurídicas",
          "Acordos de vontade: Termo de Cooperação, Termo de Adesão, Contratos, Termos Aditivos...",
          "Análise de documentação",
        ],
        compliance: ["Consultas"],
      },
      {
        id: "dssi",
        cardName: "DSSI",
        panelName: "DSSI — Diretoria de Saúde e Segurança na Indústria",
        icon: "health",
        juridico: ["Termos aditivos", "Consultas jurídicas", "Parecer PAD"],
        compliance: [],
      },
      {
        id: "suprimentos",
        cardName: "Suprimentos",
        panelName: "Suprimentos",
        icon: "supplies",
        juridico: [
          "Análise de fase interna",
          "Elaboração e validação de termos de registro de preços e contratos",
          "Processos de seleção sem disputa",
        ],
        compliance: ["Consultas"],
      },
    ],
  },
  {
    id: "senai",
    label: "SENAI",
    defaultAreaId: "engenharia",
    areas: [
      {
        id: "engenharia",
        cardName: "Engenharia",
        panelName: "Engenharia",
        icon: "engineering",
        juridico: ["Termos aditivos", "Consultas jurídicas", "Memorandos"],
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
          "Elaboração e validação de termos de registro de preços e contratos",
          "Processos de seleção sem disputa",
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
        juridico: ["Consultas jurídicas", "Contratos", "Termos aditivos", "Termos de Adesão"],
        compliance: ["Consultas", "Due diligence de clientes"],
      },
    ],
  },
];
