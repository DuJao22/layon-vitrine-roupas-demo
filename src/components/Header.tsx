import { ShoppingBag } from 'lucide-react';
import type { Categoria } from '../data/produtos';

interface HeaderProps {
  nomeLoja: string;
  totalItensSacola: number;
  onAbrirSacola: () => void;
  onIrParaCategoria: (categoria: Categoria) => void;
}

export function Header({
  nomeLoja,
  totalItensSacola,
  onAbrirSacola,
  onIrParaCategoria,
}: HeaderProps) {
  const navegarParaCatalogo = (categoria: Categoria) => {
    onIrParaCategoria(categoria);
    const el = document.getElementById('catalogo');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-30 h-16 w-full bg-canvas/95 backdrop-blur-md border-b border-line">
      <div className="mx-auto h-full max-w-[1440px] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-8">
        {/* Zona 1: Wordmark único */}
        <a
          href="#topo"
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.04em] text-ink whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas rounded-sm"
        >
          {nomeLoja}
        </a>

        {/* Zona 2: Links de navegação (desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-ink-muted"
        >
          <button
            type="button"
            onClick={() => navegarParaCatalogo('Todas')}
            className="hover:text-ink underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
          >
            Coleção
          </button>
          <button
            type="button"
            onClick={() => navegarParaCatalogo('Novidades')}
            className="hover:text-ink underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
          >
            Novidades
          </button>
          <button
            type="button"
            onClick={() => navegarParaCatalogo('Vestidos')}
            className="hover:text-ink underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
          >
            Vestidos
          </button>
          <button
            type="button"
            onClick={() => navegarParaCatalogo('Promoções')}
            className="hover:text-ink underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
          >
            Promoções
          </button>
          <a
            href="#rodape"
            className="hover:text-ink underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-2"
          >
            Sobre
          </a>
        </nav>

        {/* Zona 3: Ação principal (Sacola com contador) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onAbrirSacola}
            aria-label={`Abrir sacola com ${totalItensSacola} ${totalItensSacola === 1 ? 'item' : 'itens'}`}
            className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-4 sm:px-5 bg-ink text-canvas text-[13px] font-medium rounded-sm hover:bg-ink/88 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
            <span>Sacola</span>
            <span
              className="tabular-nums font-semibold min-w-[18px] text-center"
              data-testid="contador-sacola"
            >
              {totalItensSacola}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
