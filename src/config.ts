// Edite aqui os dados da página de vendas.
export const PRECO_VISTA = "R$ 57,00";
export const PARCELAMENTO = ""; // ex.: "ou 4x de R$ 15,90" — se vazio, a linha não aparece
export const LINK_CHECKOUT = "[COLAR A URL DO CHECKOUT]";
export const META_PIXEL_ID = "[COLAR O ID]";
export const EMAIL_SUPORTE = "[E-MAIL]";
export const RAZAO_SOCIAL_CNPJ = "[RAZÃO SOCIAL · CNPJ]";
export const INSTAGRAM = "[@seuninhosereno]";
export const MOSTRAR_DEPOIMENTOS = false;

// Fotos: cole a URL quando tiver (deixe "" para mostrar o espaço reservado).
export const FOTO_CRIADORES = "";
export const PRINT_PLANILHA = "";
export const CRIADORES = {
  nomes: "[Nomes do casal]",
  apresentacao: ["[Linha 1 de apresentação]", "[Linha 2 de apresentação]"],
};
// Preencha quando MOSTRAR_DEPOIMENTOS = true. foto é opcional.
export const DEPOIMENTOS: { texto: string; nome: string; cidade: string; foto?: string }[] = [];

/** Um valor ainda não preenchido começa com "[". */
export const preenchido = (v: string) => v.trim() !== "" && !v.trim().startsWith("[");
export const instagramUrl = () => `https://instagram.com/${INSTAGRAM.replace(/[[\]@\s]/g, "")}`;
