/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import {
  PRODUTOS,
  type Categoria,
  type CorOpcao,
  type ItemSacola,
  type Produto,
  type Tamanho,
} from './data/produtos';
import { Header } from './components/Header';
import { HeroRail } from './components/HeroRail';
import { Catalogo } from './components/Catalogo';
import { ProdutoModal } from './components/ProdutoModal';
import { SacolaDrawer } from './components/SacolaDrawer';
import { Footer } from './components/Footer';
import { LOJAS, lojaPorSlug } from './data/lojas';

const SLUG = window.location.pathname.replace(/^\/+|\/+$/g, '').split('/')[0] ?? '';
const LOJA = SLUG ? lojaPorSlug(SLUG) : undefined;
if (LOJA?.tema) {
  const r = document.documentElement.style;
  r.setProperty('--color-accent', LOJA.tema.accent);
  r.setProperty('--color-accent-soft', LOJA.tema.accentSoft);
  r.setProperty('--color-canvas', LOJA.tema.canvas);
}
const STORAGE_KEY = `vitrine-sacola-${SLUG || 'global'}-v1`;

function lerSacolaSalva(): ItemSacola[] {
  try {
    const bruto = localStorage.getItem(STORAGE_KEY);
    if (!bruto) return [];
    const parsed = JSON.parse(bruto);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function PaginaGlobal() {
  return (
    <div className="min-h-svh bg-canvas text-ink px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-[880px]">
        <p className="text-[12px] font-semibold tracking-[0.22em] uppercase text-ink-muted">Layon Dev · Contagem/MG</p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium mt-3">Vitrines digitais das lojas</h1>
        <p className="text-[15px] leading-[1.65] text-ink-muted mt-4 max-w-[620px]">
          Cada loja tem seu próprio link com as peças dela: o cliente escolhe tamanho e cor,
          monta a sacola e o pedido cai pronto no WhatsApp da loja.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
          {LOJAS.map((loja) => (
            <a key={loja.slug} href={`/${loja.slug}`} className="block border border-line bg-surface/60 p-6 hover:border-ink transition-colors">
              <p className="font-display text-2xl font-medium">{loja.nome}</p>
              <p className="text-[13px] text-ink-muted mt-1">{loja.cidade}{loja.demonstrativa ? ' · demonstrativa' : ''}</p>
              <p className="text-[14px] leading-[1.6] text-ink-muted mt-3">{loja.descricao}</p>
              <p className="text-[13px] font-semibold underline underline-offset-4 mt-4">Abrir a vitrine →</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  if (!LOJA) return <PaginaGlobal />;
  const [categoriaAtiva, setCategoriaAtiva] = useState<Categoria>('Todas');
  const [produtoSelecionado, setProdutoSelecionado] = useState<Produto | null>(null);
  const [sacolaAberta, setSacolaAberta] = useState(false);
  const [itensSacola, setItensSacola] = useState<ItemSacola[]>(() => lerSacolaSalva());
  const [avisoAdicionado, setAvisoAdicionado] = useState<string | null>(null);

  useEffect(() => { document.title = `${LOJA.nome} — vitrine digital`; }, []);

  // Persiste a sacola localmente no navegador
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(itensSacola));
    } catch {
      // Ignora erro caso armazenamento local esteja indisponível
    }
  }, [itensSacola]);

  // Remove aviso discreto após alguns segundos
  useEffect(() => {
    if (!avisoAdicionado) return;
    const timer = window.setTimeout(() => setAvisoAdicionado(null), 3200);
    return () => window.clearTimeout(timer);
  }, [avisoAdicionado]);

  // Reveal leve no scroll para blocos secundários
  useEffect(() => {
    const elementos = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
    if (elementos.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elementos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const produtosDestaque = useMemo(
    () => LOJA.produtos.filter((p) => p.destaqueHero),
    []
  );

  const totalItensSacola = useMemo(
    () => itensSacola.reduce((acc, item) => acc + item.quantidade, 0),
    [itensSacola]
  );

  const irParaCatalogo = (categoria?: Categoria) => {
    if (categoria) setCategoriaAtiva(categoria);
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAdicionarSacola = ({
    produto,
    tamanho,
    cor,
    quantidade,
  }: {
    produto: Produto;
    tamanho: Tamanho;
    cor: CorOpcao;
    quantidade: number;
  }) => {
    const chave = `${produto.id}__${tamanho}__${cor.nome}`;

    setItensSacola((anterior) => {
      const existente = anterior.find((item) => item.chave === chave);
      if (existente) {
        return anterior.map((item) =>
          item.chave === chave
            ? { ...item, quantidade: item.quantidade + quantidade }
            : item
        );
      }

      return [
        ...anterior,
        {
          chave,
          produtoId: produto.id,
          nome: produto.nome,
          preco: produto.preco,
          tamanho,
          cor,
          quantidade,
          imagem: produto.imagem,
          placaEditorial: produto.placaEditorial,
        },
      ];
    });

    setProdutoSelecionado(null);
    setAvisoAdicionado(`${produto.nome} (${tamanho} · ${cor.nome}) adicionado à sacola`);
  };

  const handleAtualizarQuantidade = (chave: string, novaQtd: number) => {
    if (novaQtd <= 0) {
      setItensSacola((anterior) => anterior.filter((item) => item.chave !== chave));
      return;
    }
    setItensSacola((anterior) =>
      anterior.map((item) =>
        item.chave === chave ? { ...item, quantidade: Math.min(20, novaQtd) } : item
      )
    );
  };

  const handleRemoverItem = (chave: string) => {
    setItensSacola((anterior) => anterior.filter((item) => item.chave !== chave));
  };

  return (
    <div className="min-h-svh flex flex-col bg-canvas text-ink overflow-x-clip">
      <Header
        nomeLoja={LOJA.nome}
        totalItensSacola={totalItensSacola}
        onAbrirSacola={() => setSacolaAberta(true)}
        onIrParaCategoria={setCategoriaAtiva}
      />

      <main className="flex-1">
        <HeroRail
          nomeLoja={LOJA.nome}
          produtosDestaque={produtosDestaque}
          onSelecionarProduto={setProdutoSelecionado}
          onVerColecao={() => irParaCatalogo('Todas')}
          onVerPromocoes={() => irParaCatalogo('Promoções')}
        />

        <Catalogo
          produtos={LOJA.produtos}
          categoriaAtiva={categoriaAtiva}
          onMudarCategoria={setCategoriaAtiva}
          onSelecionarProduto={setProdutoSelecionado}
        />

        {/* Bloco editorial curto explicando a demonstração */}
        <section
          aria-label="Como funciona esta vitrine demonstrativa"
          className="border-t border-line bg-canvas py-12 sm:py-16 reveal-on-scroll"
        >
          <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
              <div className="space-y-2">
                <p className="font-display text-2xl font-medium text-ink">
                  01. Escolha no catálogo
                </p>
                <p className="text-[14px] leading-[1.6] text-ink-muted">
                  Navegue por categoria, pesquise pelo nome e filtre rapidamente por tamanho ou cor
                  em qualquer tela.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-display text-2xl font-medium text-ink">
                  02. Defina tamanho e cor
                </p>
                <p className="text-[14px] leading-[1.6] text-ink-muted">
                  Cada peça exige a seleção de tamanho e cor antes de ir para a sacola, evitando
                  erros na hora de separar o pedido.
                </p>
              </div>
              <div className="space-y-2">
                <p className="font-display text-2xl font-medium text-ink">
                  03. Envie pelo WhatsApp
                </p>
                <p className="text-[14px] leading-[1.6] text-ink-muted">
                  A sacola organiza itens, quantidades, total, entrega e pagamento em uma única
                  mensagem pronta para enviar.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer nomeLoja={LOJA.nome} demonstrativa={LOJA.demonstrativa} onIrParaCategoria={setCategoriaAtiva} />

      <ProdutoModal
        produto={produtoSelecionado}
        onFechar={() => setProdutoSelecionado(null)}
        onAdicionar={handleAdicionarSacola}
      />

      <SacolaDrawer
        nomeLoja={LOJA.nome}
        whatsappNumero={LOJA.whatsapp}
        aberta={sacolaAberta}
        itens={itensSacola}
        onFechar={() => setSacolaAberta(false)}
        onAtualizarQuantidade={handleAtualizarQuantidade}
        onRemoverItem={handleRemoverItem}
        onIrParaCatalogo={() => irParaCatalogo('Todas')}
      />

      {/* Feedback discreto ao adicionar item */}
      {avisoAdicionado && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:max-w-sm z-40 bg-ink text-canvas px-4 py-3.5 shadow-xl flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <Check className="w-4 h-4 shrink-0 text-canvas" strokeWidth={2} aria-hidden="true" />
            <span className="text-[13px] leading-[1.35] truncate">{avisoAdicionado}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setAvisoAdicionado(null);
              setSacolaAberta(true);
            }}
            className="text-[13px] font-semibold underline underline-offset-4 whitespace-nowrap shrink-0 min-h-[36px] px-1 cursor-pointer"
          >
            Ver sacola
          </button>
        </div>
      )}
    </div>
  );
}
