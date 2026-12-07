// Edite aqui os dados da página de vendas.
// Preço no padrão da marca: R$ sem centavos.
export const PRECO_VISTA = "R$ 57";
export const PARCELAMENTO = ""; // ex.: "ou 4x de R$ 15,90" — se vazio, a linha não aparece
// Duração do acesso, em meses, contada a partir da compra (CLAUDE.md: Acesso Anual).
export const MESES_DE_ACESSO = 12;
export const LINK_CHECKOUT = "[COLAR A URL DO CHECKOUT]";
export const META_PIXEL_ID = "[COLAR O ID]";
export const EMAIL_SUPORTE = "[E-MAIL]";
export const RAZAO_SOCIAL_CNPJ = "[RAZÃO SOCIAL · CNPJ]";
export const INSTAGRAM = "[@seuninhosereno]";
export const MOSTRAR_DEPOIMENTOS = false;

// Fotos: cole a URL quando tiver. Vazio = a página usa o exemplo ilustrativo
// (print do app) ou esconde a seção (foto dos criadores).
export const FOTO_CRIADORES = "";
export const PRINT_APP = "";
// A seção "Quem criou" só aparece quando os nomes estiverem preenchidos.
export const CRIADORES = {
  nomes: "[Nomes do casal]",
  apresentacao: ["[Linha 1 de apresentação]", "[Linha 2 de apresentação]"],
};
// Preencha quando MOSTRAR_DEPOIMENTOS = true. foto é opcional.
// Só depoimentos reais, com autorização por escrito.
export const DEPOIMENTOS: { texto: string; nome: string; cidade: string; foto?: string }[] = [];

/** Um valor ainda não preenchido começa com "[". */
export const preenchido = (v: string) => v.trim() !== "" && !v.trim().startsWith("[");
export const instagramUrl = () => `https://instagram.com/${INSTAGRAM.replace(/[[\]@\s]/g, "")}`;
