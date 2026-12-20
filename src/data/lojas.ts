/**
 * LOJA GLOBAL — registro de lojas por sublink (slug).
 * Cada loja tem seu sublink: /<slug> (ex.: /atelie-demo).
 * Para adicionar uma loja nova: copie um bloco, troque slug, nome,
 * WhatsApp, Instagram e a lista de produtos pelos itens reais dela.
 * Se a loja não fechar, troque todos os itens/identidade e reuse
 * a estrutura para outro cliente do mesmo nicho (regra de João, 2026-12-20).
 */
import { PRODUTOS, type Produto } from './produtos';

export interface Loja {
  slug: string;
  nome: string;
  cidade: string;
  descricao: string;
  whatsapp: string;
  instagram?: string;
  demonstrativa: boolean;
  produtos: Produto[];
}

export const LOJAS: Loja[] = [
  {
    slug: 'atelie-demo',
    nome: 'ATELIÊ DEMO',
    cidade: 'Contagem/MG',
    descricao: 'Vitrine demonstrativa: peças, tamanhos e cores com pedido direto no WhatsApp.',
    whatsapp: '5511999999999',
    demonstrativa: true,
    produtos: PRODUTOS,
  },
];

export function lojaPorSlug(slug: string): Loja | undefined {
  return LOJAS.find((l) => l.slug === slug.toLowerCase());
}
