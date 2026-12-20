import { ArrowRight, BadgePercent, MapPin, MessageCircle, ShoppingBag, Sparkles, Stamp, Store } from 'lucide-react';
import { LOJAS } from '../data/lojas';

/* Intro/portfólio Layon Dev — técnicas adaptadas de componentes 21st.dev
   pesquisados em 2026-12-20 (hero cinematográfico #11494, bento #622,
   marquee #27531, CTA #19355; código barrado pela cota gratuita do dia)
   + códigos já baixados #43000/#46635. Implementação própria. */

const BENEFICIOS = [
  { icon: Store, titulo: 'Vitrine com a sua cara', texto: 'Nome, cores e peças da sua loja num link só seu. O cliente abre, escolhe tamanho e cor e monta a sacola.', grande: true },
  { icon: MessageCircle, titulo: 'Pedido no seu WhatsApp', texto: 'A sacola vira mensagem pronta no seu número. Sem aplicativo para baixar.', grande: false },
  { icon: Stamp, titulo: 'Cartão fidelidade digital', texto: 'Selos a cada compra e prêmio na última — e o cartão avisa o cliente quando ele está a poucos metros da loja.', grande: false },
  { icon: MapPin, titulo: 'Feito em Contagem/MG', texto: 'Pensado para o comércio de bairro: Eldorado, Centro, Cinco e região.', grande: false },
];


import { useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';

/* Entrada ao rolar (fade + subida escalonada) + tilt/glow seguindo o mouse */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current; if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>('.reveal'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((e) => e.classList.add('reveal-in')); return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('reveal-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return ref;
}
function tilt(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget; const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
  if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 5}deg) translateY(-4px)`;
  }
}
function untilt(e: MouseEvent<HTMLElement>) { e.currentTarget.style.transform = ''; }

export function IntroPortfolio() {
  const rootRef = useReveal();
  return (
    <div ref={rootRef} className="intro-root min-h-svh bg-[#070708] text-[#f5f5f4] overflow-x-clip">
      {/* HERO cinematográfico */}
      <header className="relative px-5 pt-14 pb-10 sm:px-8 overflow-hidden">
        <div className="intro-glow" aria-hidden />
        <div className="relative mx-auto max-w-[980px]">
          <p className="animate-editorial-rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold tracking-[0.22em] uppercase">
            <Sparkles size={13} className="text-[#ff7a1a]" /> Layon Dev · Contagem/MG
          </p>
          <h1 className="font-display uppercase leading-[0.92] mt-6 text-[17vw] sm:text-[104px]">
            <span className="block animate-editorial-rise">Sua loja</span>
            <span className="block texto-contorno animate-editorial-rise animate-editorial-delay-1">vendendo</span>
            <span className="block intro-gradiente animate-editorial-rise animate-editorial-delay-2">no celular</span>
          </h1>
          <p className="mt-6 max-w-[560px] text-[16px] leading-[1.65] text-[#b9b9b4]">
            Vitrine online personalizada + cartão fidelidade que chama o cliente de volta
            quando ele passa perto da loja. Veja as demonstrações abaixo e imagine a sua.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#demonstracoes" className="intro-cta inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-extrabold uppercase tracking-wide text-black">
              Ver demonstrações <ArrowRight size={17} />
            </a>
            <p className="inline-flex items-center gap-2 text-[14px] font-bold">
              <BadgePercent size={18} className="text-[#ff7a1a]" />
              Mega promoção de lançamento: <span className="intro-preco">R$ 100</span>
            </p>
          </div>
          <p className="mt-4 text-[12px] text-[#8d8d88]">Páginas abaixo são demonstrações: nome, cores e produtos de exemplo, trocados pelos da sua loja.</p>
        </div>
      </header>

      {/* MARQUEE */}
      <div className="border-y border-white/10 bg-white/[0.03] py-3 overflow-hidden" aria-hidden>
        <div className="anuncio-track font-display uppercase text-[15px] tracking-[0.14em] text-[#d8d8d3]">
          {[0, 1].map((n) => (
            <span key={n} className="flex shrink-0">
              {['Vitrine personalizada', 'Pedido no WhatsApp', 'Cartão fidelidade', 'Aviso de proximidade', 'Mega promoção R$ 100'].map((t) => (
                <span key={t} className="mx-5 flex items-center gap-5">{t}<span className="text-[#ff7a1a]">✦</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>


      {/* FULL BANNER de campanha */}
      <a href="#demonstracoes" className="fullbanner group relative block overflow-hidden" aria-label="Mega promoção de lançamento: Vitrine + Cartão Fidelidade por R$ 100 — ver demonstrações">
        <div className="fullbanner-bg" aria-hidden />
        <div className="relative px-5 sm:px-8 pt-9 pb-7 text-center">
          <span className="fullbanner-selo">Oferta de lançamento</span>
          <p className="font-display uppercase leading-[0.92] mt-4 text-[13.5vw] sm:text-[84px]">Mega promoção<br /><span className="fullbanner-contorno">de lançamento</span></p>
          <p className="mt-4 text-[16px] sm:text-[19px] font-bold">Vitrine + Cartão Fidelidade por <span className="fullbanner-preco">R$ 100</span></p>
          <p className="mt-2 text-[13px] font-extrabold uppercase tracking-[0.18em] opacity-90">Toque para ver as demonstrações <ArrowRight size={15} className="inline transition-transform group-hover:translate-x-1" /></p>
        </div>
        <div className="fullbanner-fileiras" aria-hidden>
          <div className="fullbanner-track">
            {[0,1].map((n)=>(<span key={n} className="flex shrink-0">{LOJAS.map((l)=>l.nome).map((t)=>(<span key={t} className="fullbanner-chip">{t}</span>))}</span>))}
          </div>
          <div className="fullbanner-track fullbanner-track-rev">
            {[0,1].map((n)=>(<span key={n} className="flex shrink-0">{['Cartão fidelidade','Pedido no WhatsApp','Aviso de proximidade','Nome e cores da sua loja','Mega promoção R$ 100'].map((t)=>(<span key={t} className="fullbanner-chip fullbanner-chip-alt">{t}</span>))}</span>))}
          </div>
        </div>
      </a>

      {/* BENTO de benefícios */}
      <section className="px-5 sm:px-8 py-12">
        <div className="mx-auto max-w-[980px] grid grid-cols-1 sm:grid-cols-3 gap-4">
          {BENEFICIOS.map(({ icon: Icon, titulo, texto, grande }, i) => (
            <article key={titulo} onMouseMove={tilt} onMouseLeave={untilt} style={{ transitionDelay: `${i * 70}ms` }} className={`reveal intro-card card-anim rounded-3xl border border-white/10 bg-white/[0.04] p-6 ${grande ? 'sm:col-span-2' : ''}`}>
              <Icon size={26} className="text-[#ff7a1a]" />
              <h2 className="font-display uppercase text-[22px] mt-4 leading-tight">{titulo}</h2>
              <p className="text-[14px] leading-[1.65] text-[#b9b9b4] mt-2">{texto}</p>
            </article>
          ))}
          <article onMouseMove={tilt} onMouseLeave={untilt} className="reveal intro-card card-anim intro-card-preco rounded-3xl p-6 text-black">
            <ShoppingBag size={26} />
            <h2 className="font-display uppercase text-[22px] mt-4 leading-tight">Tudo isso por R$ 100</h2>
            <p className="text-[14px] leading-[1.65] mt-2 font-medium">Vitrine + cartão fidelidade na mega promoção de lançamento.</p>
          </article>
        </div>
      </section>

      {/* GRADE de demonstrações */}
      <section id="demonstracoes" className="px-5 sm:px-8 pb-14">
        <div className="mx-auto max-w-[980px]">
          <p className="text-[12px] font-bold tracking-[0.22em] uppercase text-[#8d8d88]">Portfólio · demonstrações ao vivo</p>
          <h2 className="font-display uppercase text-[38px] sm:text-[52px] leading-none mt-3">Toque e veja<br />como ficaria a sua</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            {LOJAS.map((loja, i) => (
              <a key={loja.slug} href={`/${loja.slug}`} onMouseMove={tilt} onMouseLeave={untilt} className="reveal intro-loja card-anim group relative block overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6"
                 style={{ ['--loja-cor' as string]: loja.tema?.accent ?? '#ff7a1a', transitionDelay: `${(i % 4) * 70}ms` }}>
                <span className="intro-loja-barra" aria-hidden /><span className="card-brilho" aria-hidden /><span className="card-glow" aria-hidden />
                <p className="font-display uppercase text-[26px] leading-tight">{loja.nome}</p>
                <p className="text-[12px] uppercase tracking-[0.16em] text-[#8d8d88] mt-1">{loja.cidade} · demonstração</p>
                <p className="text-[14px] leading-[1.6] text-[#b9b9b4] mt-3">{loja.descricao}</p>
                <p className="mt-5 inline-flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-wide">
                  Abrir a vitrine <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="px-5 sm:px-8 pb-16">
        <div className="intro-cta-final relative mx-auto max-w-[980px] overflow-hidden rounded-[32px] px-6 py-12 text-center">
          <h2 className="font-display uppercase text-[40px] sm:text-[60px] leading-[0.95]">Quer a sua<br />montada assim?</h2>
          <p className="mt-4 text-[15px] text-white/85">Comente <strong>LOJA</strong> no Instagram ou chame no Direct do <strong>@layon.dev</strong>.</p>
          <a href="https://www.instagram.com/layon.dev" target="_blank" rel="noreferrer"
             className="mt-7 inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-[14px] font-extrabold uppercase tracking-wide text-white">
            <MessageCircle size={17} /> Chamar no Direct
          </a>
        </div>
        <p className="mx-auto max-w-[980px] mt-8 text-center text-[12px] text-[#8d8d88]">
          Layon Dev · Contagem/MG · Demonstrações com dados de exemplo — a sua loja entra com nome, cores e peças reais.
        </p>
      </section>
    </div>
  );
}
