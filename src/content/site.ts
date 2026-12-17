/**
 * Fatos do cliente: fonte única de verdade do site.
 * Cada valor vem da spec (docs/spec/ellen-ramos.md). O que não tem fonte fica vazio,
 * e o componente que depende dele não aparece. Nunca invente telefone, endereço,
 * preço, nota ou depoimento.
 */

export type Horario = {
  /** 0 = domingo ... 6 = sábado */
  dia: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  abre: string; // "09:00"
  fecha: string; // "18:00"
};

export type Site = {
  nome: string;
  profissao: string;
  /** Número do CRN-3. Vazio: a linha do registro não aparece. [CONFIRMAR] */
  crn?: string;
  tipoSchema: string;
  descricao: string;
  cidade: string;
  endereco: { rua: string; bairro: string; cidade: string; uf: string; cep: string };
  telefone?: string;
  whatsapp?: string;
  mensagemWhatsapp: string;
  instagram?: string;
  mapaEmbed?: string;
  horarios: Horario[];
  acaoPrincipal: { rotulo: string; href: string };
};

export const site: Site = {
  nome: "Ellen Ramos",
  profissao: "Nutricionista",
  crn: undefined,
  tipoSchema: "MedicalBusiness",
  descricao:
    "Consultas de nutrição com Ellen Ramos no Tremembé, Zona Norte de São Paulo. Atendimento de segunda a sábado, com horário no sábado de manhã.",
  cidade: "São Paulo",
  endereco: {
    rua: "Rua Maria Amália Lopes de Azevedo, 147",
    bairro: "Tremembé",
    cidade: "São Paulo",
    uf: "SP",
    cep: "02350-011",
  },
  telefone: "(11) 94344-1335",
  // [CONFIRMAR] se o número atende pelo WhatsApp
  whatsapp: "5511943441335",
  mensagemWhatsapp: "Olá, Ellen! Vim pelo site e quero agendar uma consulta de nutrição.",
  instagram: "nutri_ellenramos",
  mapaEmbed: undefined,
  // Ficha do Google (print enviado pelo cliente, "atualizado pela empresa há 4 semanas")
  horarios: [
    { dia: 1, abre: "09:15", fecha: "16:30" },
    { dia: 2, abre: "13:00", fecha: "16:30" },
    { dia: 3, abre: "09:15", fecha: "16:30" },
    { dia: 4, abre: "09:15", fecha: "16:30" },
    { dia: 6, abre: "08:00", fecha: "13:30" },
  ],
  acaoPrincipal: { rotulo: "Agendar consulta", href: "#agendar" },
};
