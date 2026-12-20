import { ArrowDownRight } from 'lucide-react';
import {
  formatarPreco,
  calcularDescontoPercentual,
  type Produto,
} from '../data/produtos';
import { ProdutoMidia } from './ProdutoMidia';

interface HeroRailProps {
  nomeLoja: string;
  produtosDestaque: Produto[];
  onSelecionarProduto: (produto: Produto) => void;
  onVerColecao: () => void;
  onVerPromocoes: () => void;
}

export function HeroRail({
  nomeLoja,
  produtosDestaque,
  onSelecionarProduto,
  onVerColecao,
  onVerPromocoes,
}: HeroRailProps) {
  // Duplicação controlada para loop suave contínuo do trilho de produtos
  const itensTrilho = [...produtosDestaque, ...produtosDestaque];

  return (
    <section
      id="topo"
      aria-label="Apresentação da coleção"
      className="relative w-full border-b border-line bg-canvas overflow-x-clip"
    >
      {/* Bloco Editorial Superior */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-8 pb-8 sm:pt-12 sm:pb-10 lg:pt-16 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-8 animate-editorial-rise">
            <p className="text-[12px] sm:text-[13px] font-medium text-ink-muted tracking-[0.04em] mb-3">
              Vitrine Digital · Loja Demonstrativa
            </p>
            <h1 className="font-display text-[clamp(2.85rem,7.2vw,5.6rem)] font-medium leading-[0.94] tracking-[-0.02em] text-ink">
              {nomeLoja}
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-5 animate-editorial-rise animate-editorial-delay-1">
            <p className="text-[15px] sm:text-[16px] leading-[1.6] text-ink-muted max-w-[38ch]">
              Alfaiataria fluida, linho natural e silhuetas atemporais reunidas em um catálogo
              pensado para escolher rápido e finalizar direto pelo WhatsApp.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onVerColecao}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 bg-accent text-white text-[14px] font-medium rounded-sm hover:bg-ink/88 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <span>Ver a coleção</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onVerPromocoes}
                className="min-h-[44px] px-1 text-[14px] font-medium text-ink underline underline-offset-4 decoration-line-strong hover:decoration-ink transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                Ver promoções
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Rail Gallery — trilho horizontal com movimento suave */}
      <div
        className="product-rail-viewport relative w-full pb-8 sm:pb-12 overflow-x-clip animate-editorial-rise animate-editorial-delay-2"
        aria-label="Galeria em destaque da coleção"
      >
        {/* Gradientes sutis nas laterais no desktop */}
        <div
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-canvas to-transparent"
          aria-hidden="true"
        />
        <div
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-canvas to-transparent"
          aria-hidden="true"
        />

        {/* Barra do trilho de roupas (Product Rail Gallery, 21st.dev) */}
        <div aria-hidden="true" className="relative mx-4 sm:mx-6 mb-1">
          <div className="rail-bar" />
          <div className="absolute inset-x-0 top-[7px] h-3 rounded-full bg-ink/10 blur-[5px]" />
        </div>

        <div className="product-rail-track flex gap-4 sm:gap-5 px-4 sm:px-6 pt-5">
          {itensTrilho.map((produto, idx) => {
            const desconto = calcularDescontoPercentual(produto.preco, produto.precoOriginal);
            const duplicado = idx >= produtosDestaque.length;

            return (
              <button
                key={`${produto.id}-${idx}`}
                type="button"
                onClick={() => onSelecionarProduto(produto)}
                aria-hidden={duplicado ? true : undefined}
                tabIndex={duplicado ? -1 : 0}
                className="group text-left w-[220px] sm:w-[260px] lg:w-[285px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas cursor-pointer"
              >
                {/* Gancho do cabide pendurado na barra */}
                <span aria-hidden="true" className="relative z-10 mx-auto -mb-1 block h-6 w-px bg-ink/35">
                  <span className="absolute -top-[7px] left-1/2 h-[13px] w-[13px] -translate-x-1/2 rounded-full border-2 border-ink/35 border-b-transparent" />
                </span>
                <div className="rail-swing" style={{ animationDelay: `${(idx % 5) * 0.7}s` }}>
                <div className="rail-turn relative aspect-[3/4] w-full overflow-hidden bg-surface">
                  <ProdutoMidia
                    imagem={produto.imagem}
                    alt={produto.altImagem ?? produto.nome}
                    nome={produto.nome}
                    codigo={produto.codigo}
                    placaEditorial={produto.placaEditorial}
                    loading="eager"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  {desconto && (
                    <span className="rail-tag absolute top-3 left-3 bg-accent text-white text-[11px] font-medium px-2.5 py-1 tracking-[0.02em] tabular-nums">
                      -{desconto}%
                    </span>
                  )}
                </div>
                </div>

                <div className="pt-3 flex items-baseline justify-between gap-3">
                  <span className="text-[13px] font-medium text-ink truncate group-hover:underline underline-offset-4">
                    {produto.nome}
                  </span>
                  <span className="text-[13px] font-medium text-ink-muted tabular-nums shrink-0">
                    {formatarPreco(produto.preco)}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
