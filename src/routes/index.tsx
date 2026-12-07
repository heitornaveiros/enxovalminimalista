import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, X, Sprout, Heart, ShieldCheck, LockKeyhole, CalendarCheck, Smartphone, Leaf, ListChecks, CircleMinus, Sparkles, Calculator, RefreshCw, CheckSquare, Instagram, BookOpen, CalendarHeart, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import heroAsset from "@/assets/enxoval-hero.png.asset.json";
import { offer, brl, purchaseLabel } from "@/lib/offer";
import { checkoutUrlWithUtm } from "@/lib/checkout";
import { trackPixel } from "@/lib/pixel";
import { OPEN_COOKIE_SETTINGS } from "@/components/CookieBanner";
import { LINK_CHECKOUT, EMAIL_SUPORTE, RAZAO_SOCIAL_CNPJ, INSTAGRAM, MOSTRAR_DEPOIMENTOS, DEPOIMENTOS, FOTO_CRIADORES, PRINT_APP, CRIADORES, preenchido, instagramUrl } from "@/config";

const SITE_URL = "https://enxovalminimalista.lovable.app/";
const seoTitle = "Enxoval Minimalista | App para montar o enxoval do bebê sem excessos";
const seoDescription = `Calculadora de roupas por estação, painel de compras e guia Anti-Enxoval, no celular. Acesso anual por ${offer.priceLabel}, pagamento único. ${offer.guaranteeDays} dias de garantia.`;
// [PENDENTE] Arte 1200×630 do app. Enquanto não houver, usa a imagem configurada no Lovable.
const OG_IMAGE = "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/lovp_7z9dqvx4c18j0965sshxe9ptey/e9658e79e64960577795f27105990117_1795783051511.png";

const savingsNote = "*Soma dos preços de referência dos 15 itens do Guia Anti-Enxoval (R$ 4.510). Preços estimados; variam conforme loja e região.";

const traditional = ["Listas enormes, com centenas de itens, que misturam o essencial com o supérfluo", "Roupas caras e desconfortáveis que o bebê usa por poucas semanas", "Quarto entulhado de coisas que só acumulam poeira", "Gasto alto em itens que ficam fechados na caixa", "Ansiedade e a sensação de estar esquecendo algo importante"];
const minimal = ["32 itens, cada um marcado como Essencial ou Opcional", "Quantidade exata de roupas por tamanho, conforme o clima do mês em que o bebê vai usar", "Conforto para o bebê e praticidade para os pais de madrugada", "Economia de até R$ 4.000* evitando os 15 itens do Anti-Enxoval", "Fase 1 pronta na semana 35. O resto, com calma."];
const steps = [
  { icon: CalendarHeart, title: "Conte a data prevista", text: "E também a rotina de lavagem e o seu orçamento. Leva dois minutos." },
  { icon: Calculator, title: "Veja o que comprar, e quanto", text: "O app calcula as roupas de cada tamanho para a estação em que o bebê vai usar e separa o essencial do opcional." },
  { icon: Wallet, title: "Acompanhe as compras", text: "Marque Comprado ou Ganho no chá e veja o saldo do orçamento atualizar na hora." },
];
const pillars = [
  { icon: Calculator, number: "01 · Roupas por estação", title: "Calculadora de roupas", text: "Informe o mês previsto do parto e veja quantos bodies, mijões, macacões e meias comprar em cada tamanho (RN, P, M e G), considerando a estação em que o bebê vai usar cada um.", tag: "Ajustada ao frio ou ao calor" },
  { icon: ListChecks, number: "02 · Organização", title: "Painel de compras", text: "Mais de 30 itens em 5 categorias (roupas, higiene, sono, amamentação e passeio), com prioridade, fase e status. Marque o que comprou ou ganhou e acompanhe o saldo do seu orçamento.", tag: "Sempre sabendo quanto falta" },
  { icon: CircleMinus, number: "03 · Compras conscientes", title: "Guia Anti-Enxoval", text: "Os 15 itens mais caros, inúteis ou arriscados do mercado infantil, com o motivo e a alternativa para cada um.", tag: "Menos compras, mais economia" },
  { icon: BookOpen, number: "04 · Para ler com calma", title: "O Guia do Enxoval Minimalista", text: "Ebook em PDF com o método C.A.S.A., o cronograma por semana de gestação, o quarto e o sono seguro, e o chá de bebê inteligente. Fica na Biblioteca do app.", tag: "Cada capítulo termina com uma tarefa de 10 minutos" },
];
const appFeatures = [
  { icon: Calculator, title: "Calculadora por estação", text: "Um bebê que nasce em julho usa o RN no inverno e o M já no verão. O app considera o clima de cada tamanho." },
  { icon: ListChecks, title: "Fase 1 e Fase 2", text: "Cada item vem como Essencial ou Opcional, e como antes ou depois do parto. Compre o que precisa agora." },
  { icon: RefreshCw, title: "Orçamento em tempo real", text: "Marque Comprado ou Ganho no chá e veja o saldo atualizar." },
  { icon: CheckSquare, title: "Anti-Enxoval com economia somada", text: "Marque o que vai evitar e veja a economia crescer." },
];
const appPreview = [
  { label: "Body manga longa", qty: "4 un." },
  { label: "Macacão com zíper duplo", qty: "3 un." },
  { label: "Mijão com pé", qty: "3 un." },
  { label: "Meias", qty: "4 pares" },
];
const offerItems = [`App Enxoval Minimalista por ${offer.accessMonths} meses`, "Calculadora de roupas por estação", "Painel de compras com mais de 30 itens e controle de orçamento", "Guia Anti-Enxoval: 15 itens para riscar", "O Guia do Enxoval Minimalista (ebook em PDF)"];
const faq = [
  { q: "O que significa ter um enxoval minimalista? Não vai faltar nada?", a: "Não. Minimalista não é faltar. É ter o que o bebê usa, no tamanho e na hora certos, sem pagar pelo que ficaria esquecido no armário." },
  { q: "Serve para bebês que vão nascer no frio ou no calor?", a: "Sim. O app olha o clima do mês em que cada tamanho vai ser usado, não só o mês do parto." },
  { q: "Quando devo começar a montar o enxoval?", a: "O ideal é entre a 16ª e a 28ª semana, mas o app ajuda mesmo quem já está na reta final e precisa filtrar o que falta." },
  { q: "Como eu recebo o acesso?", a: "Logo depois da confirmação do pagamento, você recebe no e-mail o link para entrar no app. Não precisa de senha. Funciona no celular, no tablet e no computador." },
  { q: "Preciso baixar alguma coisa?", a: "Não. O app abre no navegador. Se quiser, instale na tela inicial do celular com um toque." },
  { q: "Moro em uma região muito quente ou muito fria. A calculadora serve?", a: "Sim. Você ajusta o clima de cada mês no app. Para quem mora onde é calor o ano todo, existe o atalho \"Quente o ano todo\"." },
  { q: "Por quanto tempo tenho acesso?", a: `${offer.accessMonths} meses a partir da compra. É pagamento único, sem renovação automática. Se quiser continuar depois, é só renovar.` },
  { q: "O conteúdo substitui o pediatra?", a: "Não. As orientações de sono seguro, banho e amamentação são gerais. Confirme tudo com o pediatra do seu bebê." },
  { q: "E se eu não gostar?", a: `Você tem ${offer.guaranteeDays} dias de garantia incondicional. Se não fizer sentido para você, devolvemos 100% do valor. O acesso ao app é encerrado quando o reembolso é feito.` },
];
const jsonLd = JSON.stringify([
  {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Enxoval Minimalista · Acesso Anual",
    description: seoDescription,
    image: OG_IMAGE,
    brand: { "@type": "Brand", name: "Enxoval Minimalista" },
    offers: { "@type": "Offer", price: offer.price.toFixed(2), priceCurrency: "BRL", availability: "https://schema.org/InStock", url: SITE_URL },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(item => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  },
]);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seoTitle },
      { name: "description", content: seoDescription },
      { property: "og:title", content: seoTitle },
      { property: "og:description", content: seoDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "Enxoval Minimalista" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: "Enxoval Minimalista: app para montar o enxoval do bebê sem excessos" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: seoTitle },
      { name: "twitter:description", content: seoDescription },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [{ type: "application/ld+json", children: jsonLd }],
  }),
  component: Index,
});

function Brand({ footer = false }: { footer?: boolean }) { return <div className={`brand ${footer ? "footer-brand" : ""}`}><Sprout aria-hidden="true" /><div><span className="brand-name">Enxoval Minimalista</span>{!footer && <span className="brand-tagline">Feito por pais de segunda viagem</span>}</div></div>; }
function scrollToOffer() { document.getElementById("oferta")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }
function Index() {
  const [dialog, setDialog] = useState<"checkout" | null>(null);
  const [showBar, setShowBar] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const offerRef = useRef<HTMLElement>(null);
  const mostrarCriadores = preenchido(CRIADORES.nomes);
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
    <header className="site-header page-width"><Brand /><div className="header-actions"><span className="header-note"><Heart size={13} aria-hidden="true" /> Feito por pais. Pensado para você.</span><Button variant="navigation" className="header-button" onClick={scrollToOffer}>Garantir meu acesso <ArrowRight /></Button></div></header>
    <main>
      <section className="hero" aria-labelledby="hero-title" ref={heroRef}>
        {/* [PENDENTE] Trocar por print real do app no celular (CLAUDE.md, pendência 7). */}
        <img className="hero-photo" src={heroAsset.url} alt="Enxoval Minimalista aberto no tablet e no celular" width={1672} height={941} fetchPriority="high" decoding="async" />
        <div className="hero-content page-width"><div className="hero-copy">
          <div className="eyebrow hero-badge"><Sparkles size={12} aria-hidden="true" /> Para quem vai ter o primeiro filho</div>
          <h1 id="hero-title">Saiba exatamente o que comprar para o seu bebê. <em>E o que deixar na loja.</em></h1>
          <p className="hero-description">Um app que calcula quantas roupinhas comprar em cada tamanho, para a estação em que o bebê vai usar. Separa o essencial do opcional e mostra 15 itens que você pode riscar. <strong>Economia de até R$ 4.000*.</strong></p>
          <Button variant="purchase" className="hero-cta" onClick={purchase}>{purchaseLabel} <ArrowRight /></Button>
          <p className="hero-terms">Pagamento único · {offer.accessMonths} meses de acesso · sem renovação automática</p>
          <div className="hero-micro"><span><Check aria-hidden="true" /> App no celular, acesso imediato</span><span><Check aria-hidden="true" /> Guia em PDF incluso</span><span><Check aria-hidden="true" /> {offer.guaranteeDays} dias de garantia incondicional</span></div>
          <p className="hero-note">{savingsNote}</p>
        </div></div>
        <p className="photo-caption">Menos excessos. Mais espaço para o que importa.</p>
      </section>
      <div className="benefit-strip"><div className="benefits page-width"><div className="benefit"><Leaf aria-hidden="true" /><span>Até R$ 4.000* de economia</span></div><div className="benefit"><Heart aria-hidden="true" /><span>Criado por pais de segunda viagem</span></div><div className="benefit"><ShieldCheck aria-hidden="true" /><span>{offer.guaranteeDays} dias de garantia incondicional</span></div></div></div>
      <section className="section page-width" aria-labelledby="steps-title"><div className="section-heading"><span className="eyebrow">Como funciona</span><h2 id="steps-title">Três passos. <em>Nenhuma lista interminável.</em></h2></div><ol className="steps-grid">{steps.map((s, i) => <li className="step" key={s.title}><div className="step-icon"><s.icon aria-hidden="true" /></div><span className="step-number">Passo {i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol></section>
      <section className="section contrast-section"><div className="page-width"><div className="section-heading"><span className="eyebrow">Uma escolha que muda tudo</span><h2>O mesmo amor. <em>Muito menos excessos.</em></h2><p>Um enxoval completo não precisa ser uma lista interminável.</p></div><div className="comparison-grid"><article className="comparison-card"><span className="comparison-label">O que te vendem</span><h3>A cilada do enxoval tradicional</h3><ul className="feature-list">{traditional.map(item => <li key={item}><X aria-hidden="true" /><span>{item}</span></li>)}</ul></article><article className="comparison-card positive"><span className="comparison-label">O que você realmente precisa</span><h3>O método Enxoval Minimalista</h3><ul className="feature-list">{minimal.map(item => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}</ul></article></div></div></section>
      <section className="section page-width"><div className="section-heading"><span className="eyebrow">Seu ninho, pronto com leveza</span><h2>Tudo para começar. <em>Nada para acumular.</em></h2><p>Quatro módulos no app, do primeiro body à chegada do bebê.</p></div><div className="pillars-grid">{pillars.map(p => <article className="pillar" key={p.number}><div className="pillar-icon"><p.icon size={24} strokeWidth={1.4} aria-hidden="true" /></div><span className="pillar-number">{p.number}</span><h3>{p.title}</h3><p>{p.text}</p><span className="pillar-tag">{p.tag}</span></article>)}</div></section>
      <section className="section sheet-section"><div className="page-width"><div className="sheet-layout"><div className="sheet-intro"><span className="eyebrow"><Smartphone size={14} aria-hidden="true" /> O coração do app</span><h2>O app que faz <em>a conta por você.</em></h2><p>Nada de lista genérica copiada da internet. Você informa a data prevista, a rotina de lavagem e o orçamento. O app calcula as quantidades para o seu caso e acompanha o que já foi comprado. Funciona no celular, e dá para instalar na tela inicial.</p><ul className="feature-list">{appFeatures.map(f => <li key={f.title}><f.icon aria-hidden="true" /><span><strong>{f.title}.</strong> {f.text}</span></li>)}</ul></div>{PRINT_APP ? <img className="sheet-print" src={PRINT_APP} alt="Tela do app Enxoval Minimalista" loading="lazy" /> : <figure className="sheet-mock" role="img" aria-label="Exemplo ilustrativo do módulo Roupas para nascimento em julho: tamanho RN com 4 bodies de manga longa, 3 macacões com zíper duplo, 3 mijões com pé e 4 pares de meias. Total: RN 16, P 20, M 18 e G 17 peças."><div className="sheet-mock-header" aria-hidden="true"><span /><span /><span /><em className="sheet-mock-tag">Exemplo ilustrativo</em></div><div className="sheet-mock-title" aria-hidden="true"><Calculator size={15} /> Módulo Roupas · nascimento em julho</div><p className="sheet-mock-progress-label" aria-hidden="true">Tamanho RN</p>{appPreview.map(row => <div className="sheet-mock-row" key={row.label} aria-hidden="true"><span className="sheet-mock-label">{row.label}</span><span className="sheet-mock-qty">{row.qty}</span></div>)}<p className="sheet-mock-foot" aria-hidden="true">RN 16 · P 20 · M 18 · G 17 peças</p></figure>}</div></div></section>
      <section className="section page-width"><div className="story-layout"><div className="story-intro"><span className="eyebrow">De pais para pais</span><h2>Nós já estivemos <em>onde você está.</em></h2><div className="story-signature"><Heart aria-hidden="true" /><span>Uma segunda viagem.<br />Uma nova forma de preparar o ninho.</span></div></div><div className="story-text"><p>Na espera do nosso primeiro filho, éramos o casal perdido no shopping, diante de uma lista interminável. Compramos um carrinho trambolho, dezenas de roupinhas que ele perdeu em 10 dias e aparelhos caros que nunca saíram da caixa.</p><p>Agora, esperando o segundo, fizemos diferente. Cortamos o que não serviu e guardamos o que funcionou às 3 da manhã. Virou um app. <strong>Para você ter tudo o que precisa, sem entulhar a casa.</strong></p></div></div></section>
      {mostrarCriadores && <section className="section creators-section page-width" aria-labelledby="creators-title"><article className="creators-card">{FOTO_CRIADORES && <img className="creators-photo" src={FOTO_CRIADORES} alt={`Foto de ${CRIADORES.nomes}`} loading="lazy" />}<div><span className="eyebrow">Quem criou</span><h2 id="creators-title">{CRIADORES.nomes}</h2>{CRIADORES.apresentacao.filter(preenchido).map(l => <p key={l}>{l}</p>)}{preenchido(INSTAGRAM) && <a className="creators-link" href={instagramUrl()} target="_blank" rel="noreferrer"><Instagram size={15} aria-hidden="true" /> {INSTAGRAM}</a>}</div></article></section>}
      {MOSTRAR_DEPOIMENTOS && DEPOIMENTOS.length > 0 && <section className="section page-width"><div className="section-heading"><span className="eyebrow">Depoimentos</span><h2>Quem já usou <em>conta como foi.</em></h2></div><div className="testimonials-grid">{DEPOIMENTOS.slice(0, 3).map(d => <article className="testimonial" key={d.nome}><p>“{d.texto}”</p><div className="testimonial-author">{d.foto && <img src={d.foto} alt={d.nome} loading="lazy" />}<span><strong>{d.nome}</strong><br />{d.cidade}</span></div></article>)}</div></section>}
      <section className="section offer-section" id="oferta" ref={offerRef}><div className="page-width"><div className="offer-layout"><div className="offer-intro"><span className="eyebrow"><Sprout size={15} aria-hidden="true" /> Um começo mais tranquilo</span><h2>Prepare o enxoval.<br /><em>Preserve a sua paz.</em></h2><p>Uma escolha pequena hoje. Até R$ 4.000* a menos em coisas que ficariam na caixa. E muito mais leveza para receber o seu bebê.</p><p className="offer-list-title">O que você recebe</p><ul className="feature-list">{offerItems.map(item => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}</ul></div><article className="price-card" aria-labelledby="price-title"><span className="price-badge">Acesso anual</span>{offer.originalPrice !== null && <p className="old-price">De <s>{brl(offer.originalPrice)}</s></p>}<span className="price-prefix" id="price-title">Seu enxoval mais leve por</span><div className="price">{offer.priceLabel}</div><p className="installments">Pagamento único · {offer.accessMonths} meses de acesso · sem renovação automática</p>{offer.installmentsLabel && <p className="installments">{offer.installmentsLabel}</p>}<p className="price-anchor">Menos do que uma única peça do Anti-Enxoval.*</p><Button variant="purchase" onClick={purchase}>{purchaseLabel} <ArrowRight /></Button><p className="payment-micro"><LockKeyhole aria-hidden="true" /> Pagamento 100% seguro</p><div className="price-seals"><span><Smartphone aria-hidden="true" /> Acesso imediato</span><span><CalendarCheck aria-hidden="true" /> {offer.accessMonths} meses de acesso</span><span><ShieldCheck aria-hidden="true" /> Garantia de {offer.guaranteeDays} dias</span></div></article></div><p className="offer-note">{savingsNote}</p></div></section>
      <section className="section page-width"><div className="guarantee"><div className="guarantee-icon" aria-hidden="true"><ShieldCheck /><span>{offer.guaranteeDays}</span></div><div><span className="eyebrow">Garantia paz de mãe</span><h2 className="mt-3">Garantia incondicional de {offer.guaranteeDays} dias</h2><p>Entre no app, faça a calculadora de roupas e passe o olho no Anti-Enxoval. Se em {offer.guaranteeDays} dias você achar que não é para você, devolvemos 100% do valor. Sem perguntas.</p><p>O acesso ao app é encerrado quando o reembolso é feito.</p></div></div></section>
      <section className="section faq-section"><div className="page-width"><div className="section-heading"><span className="eyebrow">Pode perguntar, mãe</span><h2>Para deixar o coração <em>mais tranquilo.</em></h2></div><Accordion type="single" collapsible className="faq">{faq.map((item, i) => <AccordionItem key={item.q} value={`faq-${i}`}><AccordionTrigger className="faq-question">{item.q}</AccordionTrigger><AccordionContent className="faq-answer">{item.a}</AccordionContent></AccordionItem>)}</Accordion></div></section>
    </main>
    <footer className="site-footer"><div className="page-width footer-content"><div><Brand footer /><p className="footer-message">Feito com carinho por pais que entendem a sua rotina.</p><p className="footer-disclaimer">Este material é informativo e não substitui o acompanhamento do pediatra e do obstetra. Preços citados são estimativas.</p></div><div className="footer-info">{preenchido(EMAIL_SUPORTE) && <p>Suporte: <a href={`mailto:${EMAIL_SUPORTE}`}>{EMAIL_SUPORTE}</a></p>}{preenchido(RAZAO_SOCIAL_CNPJ) && <p>{RAZAO_SOCIAL_CNPJ}</p>}{preenchido(INSTAGRAM) && <p><a href={instagramUrl()} target="_blank" rel="noreferrer">{INSTAGRAM}</a></p>}<p className="footer-copyright">© 2026 Enxoval Minimalista. Todos os direitos reservados.</p></div><div className="footer-links"><Link to="/termos">Termos de uso</Link><Link to="/privacidade">Política de privacidade</Link><button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>Configurar cookies</button></div></div></footer>
    <div className={`mobile-bar ${showBar ? "visible" : ""}`} aria-hidden={!showBar}><div><span className="mobile-bar-label">Acesso anual · pagamento único</span><strong>{offer.priceLabel}</strong></div><Button variant="purchase" onClick={purchase} tabIndex={showBar ? 0 : -1}>Quero meu acesso</Button></div>
    <Dialog open={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}><DialogContent><DialogTitle>Seu enxoval mais leve está chegando</DialogTitle><DialogDescription className="leading-relaxed">As compras ainda não estão disponíveis nesta página. O link de pagamento será disponibilizado em breve.</DialogDescription><Button variant="navigation" onClick={() => setDialog(null)}>Voltar à página</Button></DialogContent></Dialog>
  </>;
}
