import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, X, Sprout, Heart, ShieldCheck, LockKeyhole, Infinity, Smartphone, Leaf, ListChecks, Headphones, CircleMinus, Sparkles, Table2, Calculator, RefreshCw, CheckSquare, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import heroAsset from "@/assets/enxoval-hero.png.asset.json";
import { offer, brl, purchaseLabel } from "@/lib/offer";
import { checkoutUrlWithUtm } from "@/lib/checkout";
import { trackPixel } from "@/lib/pixel";
import { OPEN_COOKIE_SETTINGS } from "@/components/CookieBanner";
import { LINK_CHECKOUT, EMAIL_SUPORTE, RAZAO_SOCIAL_CNPJ, INSTAGRAM, MOSTRAR_DEPOIMENTOS, DEPOIMENTOS, FOTO_CRIADORES, PRINT_PLANILHA, CRIADORES, preenchido, instagramUrl } from "@/config";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Enxoval Minimalista | Calculadora e planilha para montar o enxoval sem exageros" },
    { name: "description", content: `Planilha com calculadora de roupas por estação, painel de compras e guia Anti-Enxoval. Evite gastos desnecessários por ${offer.priceLabel}. 7 dias de garantia.` },
    { property: "og:title", content: "Enxoval Minimalista | Calculadora e planilha para montar o enxoval sem exageros" },
    { property: "og:description", content: `Planilha com calculadora de roupas por estação, painel de compras e guia Anti-Enxoval. Evite gastos desnecessários por ${offer.priceLabel}. 7 dias de garantia.` },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: "Enxoval Minimalista | Calculadora e planilha para montar o enxoval sem exageros" },
    { name: "twitter:description", content: `Planilha com calculadora de roupas por estação, painel de compras e guia Anti-Enxoval. Evite gastos desnecessários por ${offer.priceLabel}. 7 dias de garantia.` },
  ], links: [{ rel: "canonical", href: "https://enxovalminimalista.lovable.app/" }] }),
  component: Index,
});

const traditional = ["Listas enormes, com centenas de itens, que misturam o essencial com o supérfluo", "Roupas caras e desconfortáveis que o bebê usa por poucas semanas", "Quarto entulhado de coisas que só acumulam poeira", "Gasto alto em itens que ficam fechados na caixa", "Ansiedade e a sensação de estar esquecendo algo importante"];
const minimal = ["Lista enxuta, prática e pensada para a rotina real", "Calculadora de roupinhas por estação do ano", "Conforto para o bebê e praticidade para os pais de madrugada", "Economia de até R$ 4.000* evitando os 15 itens do Anti-Enxoval", "Mais tranquilidade para curtir a gestação"];
const pillars = [
  { icon: Calculator, number: "01 · Roupas por estação", title: "Calculadora de roupas", text: "Informe o mês previsto do parto e veja quantos bodies, mijões, macacões e meias comprar em cada tamanho (RN, P, M e G), considerando a estação em que o bebê vai usar cada um.", tag: "Ajustada ao frio ou ao calor" },
  { icon: ListChecks, number: "02 · Organização", title: "Painel de compras", text: "Mais de 30 itens por categoria (roupas, higiene, sono, amamentação e passeio), com prioridade, fase e status. Marque o que comprou ou ganhou e acompanhe o saldo do seu orçamento.", tag: "Sempre sabendo quanto falta" },
  { icon: CircleMinus, number: "03 · Compras conscientes", title: "Guia Anti-Enxoval", text: "Os 15 itens mais caros, inúteis ou arriscados do mercado infantil, com o motivo e a alternativa para cada um.", tag: "Menos compras, mais economia" },
  { icon: Headphones, number: "04 · Experiência real", title: "Áudios curtos", text: "5 áudios de cerca de 3 minutos para ouvir no trânsito ou no descanso.", tag: "Direto ao ponto, com carinho" },
];
const sheetFeatures = [
  { icon: Calculator, title: "Calculadora por estação", text: "Escolha o mês previsto do parto e a planilha considera o clima de cada tamanho: um bebê que nasce em julho usa o RN no inverno e o M já no verão." },
  { icon: Table2, title: "Painel de compras", text: "Cada item vem como Essencial ou Opcional, e como Fase 1 (antes do parto) ou Fase 2 (depois). Compre o que precisa agora e deixe o resto para depois." },
  { icon: RefreshCw, title: "Orçamento em tempo real", text: "Marque Comprado ou Ganho em chá de bebê e veja quanto já gastou, quanto falta e o saldo do seu orçamento." },
  { icon: CheckSquare, title: "Anti-Enxoval com economia somada", text: "Marque o que você vai evitar e veja a economia total crescer." },
];
const sheetPreview = [
  { label: "Body manga longa", qty: "4 un." },
  { label: "Macacão com zíper duplo", qty: "3 un." },
  { label: "Mijão com pé", qty: "3 un." },
  { label: "Meias", qty: "4 pares" },
];
const offerItems = ["Calculadora de roupas por estação", "Painel de compras com 30+ itens", "Guia Anti-Enxoval: 15 itens para evitar", "5 áudios curtos com dicas práticas"];
const faq = [
  { q: "O que significa ter um enxoval minimalista? Não vai faltar nada?", a: "Pelo contrário! Significa ter exatamente tudo o que o bebê precisa, com qualidade e conforto, sem gastar com excessos inúteis que ficam esquecidos no armário." },
  { q: "Serve para bebês que vão nascer no frio ou no calor?", a: "Sim! A calculadora ajusta automaticamente as peças de acordo com a estação do nascimento, para que o seu bebê tenha conforto em qualquer época do ano." },
  { q: "Quando devo começar a montar o enxoval?", a: "O ideal é entre a 16ª e a 28ª semana, mas o guia ajuda mesmo quem já está na reta final e precisa filtrar o que falta." },
  { q: "Como eu recebo o acesso?", a: "Imediatamente após a confirmação do pagamento, você recebe o link no seu e-mail e WhatsApp para acessar no celular, tablet ou computador." },
  { q: "Funciona no Excel e no Google Planilhas?", a: "Sim. Você recebe um arquivo .xlsx que abre no Excel e no Google Planilhas (é só enviar para o seu Drive). No celular, use o app do Google Planilhas ou do Excel." },
  { q: "Moro em uma região muito quente ou muito fria. A calculadora serve?", a: "Sim. Você pode ajustar o clima de cada mês na tabela de apoio da própria planilha." },
  { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia incondicional. Se não fizer sentido para você, devolvemos 100% do valor." },
];
function Brand({ footer = false }: { footer?: boolean }) { return <div className={`brand ${footer ? "footer-brand" : ""}`}><Sprout aria-hidden="true" /><div><span className="brand-name">Enxoval Minimalista</span>{!footer && <span className="brand-tagline">Guia prático por pais de 2ª viagem</span>}</div></div>; }
function scrollToOffer() { document.getElementById("oferta")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }
function Index() {
  const [dialog, setDialog] = useState<"checkout" | null>(null);
  const [showBar, setShowBar] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const offerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    let heroGone = false, offerSeen = false, viewed = false;
    const update = () => setShowBar(heroGone && !offerSeen);
    const io = new IntersectionObserver(entries => { for (const e of entries) {
      if (e.target === heroRef.current) heroGone = !e.isIntersecting && e.boundingClientRect.top < 0;
      if (e.target === offerRef.current) { offerSeen = e.isIntersecting; if (e.isIntersecting && !viewed) { viewed = true; trackPixel("ViewContent"); } }
    } update(); });
    if (heroRef.current) io.observe(heroRef.current);
    if (offerRef.current) io.observe(offerRef.current);
    return () => io.disconnect();
  }, []);
  const purchase = () => {
    trackPixel("InitiateCheckout");
    if (!preenchido(LINK_CHECKOUT)) { setDialog("checkout"); return; }
    const url = checkoutUrlWithUtm(LINK_CHECKOUT, window.location.search);
    window.setTimeout(() => window.location.assign(url), 200);
  };
  return <>
    <header className="site-header page-width"><Brand /><div className="header-actions"><span className="header-note"><Heart size={13} /> Feito por pais. Pensado para você.</span><Button variant="navigation" className="header-button" onClick={scrollToOffer}>Garantir meu acesso <ArrowRight /></Button></div></header>
    <main>
      <section className="hero" aria-labelledby="hero-title" ref={heroRef}>
        <img className="hero-photo" src={heroAsset.url} alt="Planilha do Enxoval Minimalista no tablet e checklist no celular" fetchPriority="high" />
        <div className="hero-content page-width"><div className="hero-copy">
          <div className="eyebrow hero-badge"><Sparkles size={12} /> O guia prático para quem vai ter o primeiro filho</div>
          <h1 id="hero-title">Boa parte do que as lojas colocam na sua lista de enxoval <em>só acumula poeira e esvazia o seu bolso.</em></h1>
          <p className="hero-description">Monte um enxoval enxuto e completo comprando só o que seu bebê vai realmente usar. <strong>Economize até R$ 4.000*</strong>, deixe a ansiedade para trás e saiba exatamente o que é essencial.</p>
          <Button variant="purchase" className="hero-cta" onClick={purchase}>{purchaseLabel} <ArrowRight /></Button>
          <div className="hero-micro"><span><Check /> Acesso imediato no celular</span><span><Check /> Planilha interativa + guia em PDF</span><span><Check /> 7 dias de garantia incondicional</span></div>
          <p className="hero-note">*Estimativa de economia ao evitar os 15 itens do Guia Anti-Enxoval, com preços de referência. Os valores variam conforme loja e região.</p>
        </div></div>
        <p className="photo-caption">Menos excessos. Mais espaço para o que importa.</p>
      </section>
      <div className="benefit-strip"><div className="benefits page-width"><div className="benefit"><Leaf /><span>Até R$ 4.000* de economia</span></div><div className="benefit"><Heart /><span>Criado por pais de segunda viagem</span></div><div className="benefit"><ShieldCheck /><span>7 dias para experimentar sem risco</span></div></div></div>
      <section className="section page-width"><div className="story-layout"><div className="story-intro"><span className="eyebrow">De pais para pais</span><h2>Nós já estivemos exatamente <em>onde você está hoje...</em></h2><div className="story-signature"><Heart /><span>Uma segunda viagem.<br />Uma nova forma de preparar o ninho.</span></div></div><div className="story-text"><p>Na espera do nosso primeiro filho, nós éramos aquele casal perdido em lojas de shopping, olhando listas intermináveis de 200 itens recomendadas pela internet. Compramos carrinho trambolho, dezenas de roupinhas que ele perdeu em 10 dias e aparelhos caros que nunca saíram da caixa.</p><p>Agora, esperando nosso segundo bebê, adotamos o minimalismo na prática: reunimos toda a experiência do que realmente funciona na rotina com um recém-nascido e criamos um método simples para <strong>você ter tudo o que precisa, sem entulhar a casa.</strong></p></div></div></section>
      <section className="section creators-section page-width" aria-labelledby="creators-title"><article className="creators-card">{FOTO_CRIADORES ? <img className="creators-photo" src={FOTO_CRIADORES} alt={`Foto de ${CRIADORES.nomes}`} loading="lazy" /> : <div className="creators-photo creators-placeholder" aria-hidden="true"><Heart /><span>Foto do casal</span></div>}<div><span className="eyebrow">Quem criou</span><h2 id="creators-title">{CRIADORES.nomes}</h2>{CRIADORES.apresentacao.map(l => <p key={l}>{l}</p>)}<a className="creators-link" href={instagramUrl()} target="_blank" rel="noreferrer"><Instagram size={15} /> {INSTAGRAM}</a></div></article></section>
      {MOSTRAR_DEPOIMENTOS && DEPOIMENTOS.length > 0 && <section className="section page-width"><div className="section-heading"><span className="eyebrow">Depoimentos</span><h2>Quem já usou <em>conta como foi.</em></h2></div><div className="testimonials-grid">{DEPOIMENTOS.slice(0, 3).map(d => <article className="testimonial" key={d.nome}><p>“{d.texto}”</p><div className="testimonial-author">{d.foto && <img src={d.foto} alt={d.nome} loading="lazy" />}<span><strong>{d.nome}</strong><br />{d.cidade}</span></div></article>)}</div></section>}
      <section className="section contrast-section"><div className="page-width"><div className="section-heading"><span className="eyebrow">Uma escolha que muda tudo</span><h2>O mesmo amor. <em>Muito menos excessos.</em></h2><p>Um enxoval completo não precisa ser uma lista interminável.</p></div><div className="comparison-grid"><article className="comparison-card"><span className="comparison-label">O que te vendem</span><h3>A cilada do enxoval tradicional</h3><ul className="feature-list">{traditional.map(item => <li key={item}><X /><span>{item}</span></li>)}</ul></article><article className="comparison-card positive"><span className="comparison-label text-primary">O que você realmente precisa</span><h3>O método Enxoval Minimalista</h3><ul className="feature-list">{minimal.map(item => <li key={item}><Check /><span>{item}</span></li>)}</ul></article></div></div></section>
      <section className="section page-width"><div className="section-heading"><span className="eyebrow">Seu ninho, pronto com leveza</span><h2>Tudo para começar. <em>Nada para acumular.</em></h2><p>Quatro abas da planilha que acompanham você da primeira compra à chegada do bebê.</p></div><div className="pillars-grid">{pillars.map(p => <article className="pillar" key={p.number}><div className="pillar-icon"><p.icon size={24} strokeWidth={1.4} /></div><span className="pillar-number">{p.number}</span><h3>{p.title}</h3><p>{p.text}</p><span className="pillar-tag">{p.tag}</span></article>)}</div></section>
      <section className="section sheet-section"><div className="page-width"><div className="sheet-layout"><div className="sheet-intro"><span className="eyebrow"><Table2 size={14} /> A estrela do pacote</span><h2>A planilha que faz o <em>trabalho pesado por você.</em></h2><p>Nada de listas genéricas copiadas da internet. A nossa planilha calcula as quantidades para o seu caso e acompanha o que já foi comprado. Funciona no Excel e no Google Planilhas.</p><ul className="feature-list">{sheetFeatures.map(f => <li key={f.title}><f.icon /><span><strong>{f.title}.</strong> {f.text}</span></li>)}</ul></div>{PRINT_PLANILHA ? <img className="sheet-print" src={PRINT_PLANILHA} alt="Print da planilha Enxoval Minimalista" loading="lazy" /> : <div className="sheet-mock" aria-label="Exemplo ilustrativo da calculadora de roupas"><div className="sheet-mock-header"><span /><span /><span /><em className="sheet-mock-tag">Exemplo ilustrativo</em></div><div className="sheet-mock-title"><Table2 size={15} /> Calculadora de roupas · nascimento em julho</div><p className="sheet-mock-progress-label">Tamanho RN</p>{sheetPreview.map(row => <div className="sheet-mock-row" key={row.label}><span className="sheet-mock-label">{row.label}</span><span className="sheet-mock-qty">{row.qty}</span></div>)}<p className="sheet-mock-foot">RN 16 · P 20 · M 18 · G 17 peças</p></div>}</div></div></section>
      <section className="section offer-section" id="oferta" ref={offerRef}><div className="page-width"><div className="offer-layout"><div className="offer-intro"><span className="eyebrow"><Sprout size={15} /> Um começo mais tranquilo</span><h2>Prepare o enxoval.<br /><em>Preserve a sua paz.</em></h2><p>Uma pequena escolha hoje. Milhares de reais economizados e muito mais leveza para receber o seu bebê.</p><p className="offer-list-title">O que você recebe</p><ul className="feature-list">{offerItems.map(item => <li key={item}><Check /><span>{item}</span></li>)}</ul></div><article className="price-card"><span className="price-badge">OFERTA ESPECIAL PARA GESTANTES</span><p className="old-price">De <s>{brl(offer.originalPrice)}</s></p><span className="price-prefix">Seu enxoval mais leve por apenas</span><div className="price">{offer.priceLabel}</div><p className="installments">à vista</p>{offer.installmentsLabel && <p className="installments">{offer.installmentsLabel}</p>}<p className="price-anchor">Menos do que um macacão que o bebê<br />usaria por apenas uma semana.</p><Button variant="purchase" onClick={purchase}>{purchaseLabel} <ArrowRight /></Button><p className="payment-micro"><LockKeyhole /> Pagamento 100% seguro</p><div className="price-seals"><span><Smartphone /> Acesso imediato</span><span><Infinity /> Acesso vitalício</span><span><ShieldCheck /> Garantia de 7 dias</span></div></article></div></div></section>
      <section className="section page-width"><div className="guarantee"><div className="guarantee-icon"><ShieldCheck /><span>{offer.guaranteeDays}</span></div><div><span className="eyebrow">Garantia paz de mãe</span><h2 className="mt-3">Garantia incondicional de 7 dias</h2><p>Abra a planilha, use o painel e compare com as listas tradicionais. Se por qualquer motivo você sentir que não é para você, devolvemos 100% do valor em até 7 dias, sem perguntas e sem burocracia.</p></div></div></section>
      <section className="section faq-section"><div className="page-width"><div className="section-heading"><span className="eyebrow">Pode perguntar, mãe</span><h2>Para deixar o coração <em>mais tranquilo.</em></h2></div><Accordion type="single" collapsible className="faq">{faq.map((item, i) => <AccordionItem key={item.q} value={`faq-${i}`}><AccordionTrigger className="faq-question">{item.q}</AccordionTrigger><AccordionContent className="faq-answer">{item.a}</AccordionContent></AccordionItem>)}</Accordion></div></section>
    </main>
    <footer className="site-footer"><div className="page-width footer-content"><div><Brand footer /><p className="footer-message">Feito com carinho por pais que entendem a sua rotina.</p><p className="footer-disclaimer">Este material é informativo e não substitui o acompanhamento do pediatra e do obstetra.</p></div><div className="footer-info"><p>Suporte: {preenchido(EMAIL_SUPORTE) ? <a href={`mailto:${EMAIL_SUPORTE}`}>{EMAIL_SUPORTE}</a> : EMAIL_SUPORTE}</p><p>{RAZAO_SOCIAL_CNPJ}</p><p><a href={instagramUrl()} target="_blank" rel="noreferrer">{INSTAGRAM}</a></p><p className="footer-copyright">© 2026 Enxoval Minimalista. Todos os direitos reservados.</p></div><div className="footer-links"><Link to="/termos">Termos de uso</Link><Link to="/privacidade">Política de privacidade</Link><button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>Configurar cookies</button></div></div></footer>
    <div className={`mobile-bar ${showBar ? "visible" : ""}`} aria-hidden={!showBar}><div><span className="mobile-bar-label">Acesso completo</span><strong>{offer.priceLabel}</strong></div><Button variant="purchase" onClick={purchase} tabIndex={showBar ? 0 : -1}>{purchaseLabel}</Button></div>
    <Dialog open={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}><DialogContent><DialogTitle>Seu enxoval mais leve está chegando</DialogTitle><DialogDescription className="leading-relaxed">As compras ainda não estão disponíveis nesta página. O link de pagamento será disponibilizado em breve.</DialogDescription><Button variant="navigation" onClick={() => setDialog(null)}>Voltar à página</Button></DialogContent></Dialog>
  </>;
}
