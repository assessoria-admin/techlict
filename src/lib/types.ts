export type DocumentStatus = "valido" | "vencido" | "faltando";

export type DocumentCategory =
  | "CAT"
  | "ART"
  | "CND Federal"
  | "CND Estadual"
  | "CND Municipal"
  | "FGTS"
  | "Balanço Patrimonial"
  | "Alvará"
  | "Registro Conselho"
  | "Atestado Técnico"
  | "Outros";

export interface AcervoDocument {
  id: string;
  nome: string;
  categoria: DocumentCategory;
  emissao: string;
  validade: string | null;
  vinculo: string;
  status: "valido" | "vencido";
  tamanho: string;
}

export interface RequisitoMatch {
  id: string;
  requisito: string;
  categoria: DocumentCategory;
  status: DocumentStatus;
  documento?: string;
  score?: number;
  validade?: string;
}

export type LicitacaoStatus = "analisando" | "em_andamento" | "pronta" | "enviada";

export interface Licitacao {
  id: string;
  titulo: string;
  orgao: string;
  modalidade: string;
  numeroEdital: string;
  prazo: string;
  status: LicitacaoStatus;
  percentual: number;
  requisitos: RequisitoMatch[];
}
