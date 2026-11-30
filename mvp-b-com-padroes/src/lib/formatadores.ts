// Formatação centralizada (evita repetir toLocaleString em cada tela).
const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const numero = new Intl.NumberFormat("pt-BR");

export const formatarMoeda = (valor: number) => moeda.format(valor);
export const formatarNumero = (valor: number) => numero.format(valor);
export const formatarData = (isoData: string) => new Date(isoData + "T00:00:00").toLocaleDateString("pt-BR");
export const formatarLocal = (cidade: string, uf: string) => (uf ? `${cidade} - ${uf}` : cidade);
export const percentual = (parte: number, total: number) => (total > 0 ? Math.min(100, Math.round((parte / total) * 100)) : 0);
export const somar = (valores: number[]) => valores.reduce((total, v) => total + v, 0);
export const pluralizar = (qtd: number, singular: string, plural: string) => `${qtd} ${qtd === 1 ? singular : plural}`;
const moedaInteira = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
export const formatarMoedaInteira = (valor: number) => moedaInteira.format(valor);
export const formatarDataDeRegistro = (timestamp: string) => new Date(timestamp).toLocaleDateString("pt-BR");
