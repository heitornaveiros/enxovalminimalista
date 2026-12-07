import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, X, Sprout, Heart, ShieldCheck, LockKeyhole, CalendarCheck, Smartphone, ListChecks, CircleMinus, Calculator, Instagram, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { offer, purchaseLabel, brl } from "@/lib/offer";
import { checkoutUrlWithUtm } from "@/lib/checkout";
import { trackPixel } from "@/lib/pixel";
import { OPEN_COOKIE_SETTINGS } from "@/components/CookieBanner";
import { LINK_CHECKOUT, EMAIL_SUPORTE, RAZAO_SOCIAL_CNPJ, INSTAGRAM, MOSTRAR_DEPOIMENTOS, DEPOIMENTOS, FOTO_CRIADORES, CRIADORES, preenchido, instagramUrl } from "@/config";

const SITE_URL = "https://enxovalminimalista.lovable.app/";
const seoTitle = "Enxoval Minimalista | App para montar o enxoval do bebê sem excessos";
const seoDescription = `Calculadora de roupas por estação, painel de compras e guia Anti-Enxoval, no celular. Acesso anual por ${offer.priceLabel}, pagamento único. ${offer.guaranteeDays} dias de garantia.`;
// [PENDENTE] Arte 1200×630 do app. Enquanto não houver, usa a imagem configurada no Lovable.
const OG_IMAGE = "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/lovp_7z9dqvx4c18j0965sshxe9ptey/e9658e79e64960577795f27105990117_1795783051511.png";

const savingsNote = "*Soma dos preços de referência dos 15 itens do Guia Anti-Enxoval (R$ 4.510). Preços estimados; variam conforme loja e região.";

// Números reais do app (data/roupas.json, meses.json): parto em julho, lavagem a cada 2 dias.
const tamanhos = [
  { t: "RN", mes: "Julho", estacao: "Inverno", total: 16 },
  { t: "P", mes: "Setembro", estacao: "Primavera", total: 20 },
  { t: "M", mes: "Dezembro", estacao: "Verão", total: 18 },
  { t: "G", mes: "Março", estacao: "Outono", total: 17 },
];
const pecasRN = [["Body manga longa", "4"], ["Macacão com zíper duplo", "3"], ["Mijão com pé", "3"], ["Meias", "4 pares"], ["Body manga curta", "1"], ["Mijão sem pé (calça)", "1"]];
// Painel com a lista inicial do app e orçamento de R$ 5.000 (critérios de aceite do CLAUDE.md).
const painel = [
  { cat: "Roupas", total: 1667, ess: 1667 },
  { cat: "Higiene", total: 582, ess: 582 },
  { cat: "Quarto", total: 1890, ess: 1070 },
  { cat: "Amamentação", total: 1335, ess: 320 },
  { cat: "Passeio", total: 1450, ess: 1200 },
];
const painelMax = Math.max(...painel.map(p => p.total));
// Os 6 itens mais caros do Anti-Enxoval (data/anti_enxoval.json); os 15 somam R$ 4.510.
const antiTop = [["Kit completo de decoração temática", 800], ["Balanço ou cadeira de descanso elétrica", 700], ["Babá eletrônica com câmera Wi-Fi", 500], ["Kit de berço com protetores e almofadas", 400], ["Excesso de bodies tamanho RN", 400], ["Banheira de luxo com trocador acoplado", 250]] as const;
const antiResto = 4510 - antiTop.reduce((s, [, v]) => s + v, 0);

const traditional = ["Listas enormes, com centenas de itens, que misturam o essencial com o supérfluo", "Roupas caras e desconfortáveis que o bebê usa por poucas semanas", "Quarto entulhado de coisas que só acumulam poeira", "Gasto alto em itens que ficam fechados na caixa", "Ansiedade e a sensação de estar esquecendo algo importante"];
const minimal = ["32 itens, cada um marcado como Essencial ou Opcional", "Quantidade exata de roupas por tamanho, conforme o clima do mês em que o bebê vai usar", "Conforto para o bebê e praticidade para os pais de madrugada", "Economia de até R$ 4.000* evitando os 15 itens do Anti-Enxoval", "Fase 1 pronta na semana 35. O resto, com calma."];
const steps = [
  { title: "Conte a data prevista", text: "E também a rotina de lavagem e o seu orçamento. Leva dois minutos." },
  { title: "Veja o que comprar, e quanto", text: "O app calcula as roupas de cada tamanho para a estação em que o bebê vai usar e separa o essencial do opcional." },
  { title: "Acompanhe as compras", text: "Marque Comprado ou Ganho no chá e veja o saldo do orçamento atualizar na hora." },
];
const modulos = [
  { icon: Calculator, title: "Calculadora de roupas", text: "Quantos bodies, mijões, macacões e meias comprar em cada tamanho, pela estação em que o bebê vai usar." },
  { icon: ListChecks, title: "Painel de compras", text: "Mais de 30 itens em 5 categorias, com prioridade, fase e status. Marque o que comprou ou ganhou e veja o saldo." },
  { icon: CircleMinus, title: "Guia Anti-Enxoval", text: "Os 15 itens mais caros, inúteis ou arriscados do mercado infantil, com o motivo e a alternativa para cada um." },
  { icon: BookOpen, title: "O Guia do Enxoval Minimalista", text: "Ebook em PDF com o método C.A.S.A., o cronograma por semana e o sono seguro. Fica na Biblioteca do app." },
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

function TelaRoupas() {
  return <figure className="phone" role="img" aria-label="Tela do módulo Roupas do app, para parto em julho: RN 16 peças no inverno, P 20 na primavera, M 18 no verão e G 17 no outono. No tamanho RN: 4 bodies de manga longa, 3 macacões com zíper duplo, 3 mijões com pé, 4 pares de meias, 1 body de manga curta e 1 calça.">
    <div className="phone-screen" aria-hidden="true">
      <div className="phone-status"><span>9:41</span><span className="phone-notch" /><span>100%</span></div>
      <p className="app-eyebrow">Roupas</p>
      <p className="app-title">Só o que vai servir</p>
      <p className="app-note">Parto em julho · lavagem a cada 2 dias</p>
      <div className="size-row">{tamanhos.map((s, i) => <div className={`size-tag${i === 0 ? " is-active" : ""}`} key={s.t}><b>{s.t}</b><span>{s.total} peças</span><small>{s.estacao}</small></div>)}</div>
      <div className="app-card">
        <p className="app-card-title">RN · 0 a 1 mês</p>
        <p className="app-note">Julho · inverno · peças para o frio</p>
        {pecasRN.map(([nome, qtd]) => <div className="app-row" key={nome}><span>{nome}</span><b>{qtd}</b></div>)}
      </div>
    </div>
  </figure>;
}

function PainelCompras() {
  return <figure className="panel" aria-labelledby="panel-cap">
    <div className="panel-head"><p className="panel-title">Painel de compras</p><p className="panel-meta">Orçamento {brl(5000)}</p></div>
    <dl className="panel-figs">
      <div><dt>Essenciais</dt><dd>{brl(4839)}</dd></div>
      <div><dt>Lista completa</dt><dd>{brl(6924)}</dd></div>
      <div className="is-key"><dt>Saldo</dt><dd>{brl(161)}</dd></div>
    </dl>
    <ul className="panel-bars">{painel.map(p => <li key={p.cat}><span className="panel-cat">{p.cat}</span><span className="bar" style={{ width: `${(p.total / painelMax) * 100}%` }}><span className="bar-ess" style={{ width: `${(p.ess / p.total) * 100}%` }} /></span><span className="panel-val">{brl(p.ess)}</span></li>)}</ul>
    <figcaption id="panel-cap"><span className="key"><span className="key-ess" /> Essencial</span><span className="key"><span className="key-opt" /> Opcional</span><span>Exemplo com a lista inicial do app</span></figcaption>
  </figure>;
}

function ListaRiscada() {
  return <figure className="strike-list" aria-labelledby="strike-cap">
    <p className="strike-head">Vou evitar</p>
    <ul>{antiTop.map(([nome, valor]) => <li key={nome}><s>{nome}</s><span>{brl(valor)}</span></li>)}<li className="strike-more"><span>Mais 9 itens do guia</span><span>{brl(antiResto)}</span></li></ul>
    <p className="strike-total"><span>Economia possível</span><b>{brl(4510)}*</b></p>
    <figcaption id="strike-cap">*Preços de referência, estimados. Variam conforme loja e região.</figcaption>
  </figure>;
}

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
    <header className="site-header page-width"><Brand /><Button variant="navigation" className="header-button" onClick={scrollToOffer}>Ver o preço</Button></header>
    <main>
      <section className="hero page-width" aria-labelledby="hero-title" ref={heroRef}>
        <div className="hero-copy">
          <p className="eyebrow">Para quem vai ter o primeiro filho</p>
          <h1 id="hero-title">Saiba exatamente o que comprar para o seu bebê. <em>E o que deixar na loja.</em></h1>
          <p className="hero-description">Um app que calcula quantas roupinhas comprar em cada tamanho, para a estação em que o bebê vai usar. Separa o essencial do opcional e mostra 15 itens que você pode riscar. <strong>Economia de até R$ 4.000*.</strong></p>
          <Button variant="purchase" className="hero-cta" onClick={purchase}>{purchaseLabel} <ArrowRight /></Button>
          <p className="hero-terms">Pagamento único · {offer.accessMonths} meses de acesso · {offer.guaranteeDays} dias de garantia</p>
          <p className="hero-note">{savingsNote}</p>
        </div>
        <TelaRoupas />
      </section>
      <section className="section steps-band" aria-labelledby="steps-title"><div className="page-width"><h2 id="steps-title" className="steps-title">Como funciona</h2><ol className="steps-grid">{steps.map((s, i) => <li className="step" key={s.title}><span className="step-number">{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}</ol></div></section>
      <section className="section contrast-section"><div className="page-width"><div className="section-heading"><p className="eyebrow">Uma escolha que muda tudo</p><h2>O mesmo amor. Muito menos excessos.</h2><p>Um enxoval completo não precisa ser uma lista interminável.</p></div><div className="comparison-grid"><article className="comparison-card"><p className="comparison-label">O que te vendem</p><h3>A cilada do enxoval tradicional</h3><ul className="feature-list">{traditional.map(item => <li key={item}><X aria-hidden="true" /><span>{item}</span></li>)}</ul></article><article className="comparison-card positive"><p className="comparison-label">O que você realmente precisa</p><h3>O método Enxoval Minimalista</h3><ul className="feature-list">{minimal.map(item => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}</ul></article></div></div></section>
      <section className="section page-width split" aria-labelledby="mods-title"><div><p className="eyebrow">Seu ninho, pronto com leveza</p><h2 id="mods-title">Tudo para começar. Nada para acumular.</h2><p className="split-lead">Quatro módulos no app, do primeiro body à chegada do bebê.</p><ul className="mod-list">{modulos.map(m => <li key={m.title}><m.icon aria-hidden="true" /><div><h3>{m.title}</h3><p>{m.text}</p></div></li>)}</ul></div><PainelCompras /></section>
      <section className="section anti-band" aria-labelledby="anti-title"><div className="page-width split split-flip"><ListaRiscada /><div><p className="eyebrow">Guia Anti-Enxoval</p><h2 id="anti-title">15 itens que você pode riscar da lista.</h2><p className="split-lead">Caros, inúteis ou arriscados. Para cada um, o app explica o motivo e dá uma alternativa. Marque o que vai evitar e veja a economia somar.</p><p className="split-lead">Alguns são questão de segurança, como protetores de berço e ninhos para dormir, que pediatras desaconselham.</p></div></div></section>
      <section className="section page-width"><div className="story-layout"><div className="story-intro"><p className="eyebrow">De pais para pais</p><h2>Nós já estivemos onde você está.</h2></div><div className="story-text"><p>Na espera do nosso primeiro filho, éramos o casal perdido no shopping, diante de uma lista interminável. Compramos um carrinho trambolho, dezenas de roupinhas que ele perdeu em 10 dias e aparelhos caros que nunca saíram da caixa.</p><p>Agora, esperando o segundo, fizemos diferente. Cortamos o que não serviu e guardamos o que funcionou às 3 da manhã. Virou um app. <strong>Para você ter tudo o que precisa, sem entulhar a casa.</strong></p></div></div></section>
      {mostrarCriadores && <section className="section creators-section page-width" aria-labelledby="creators-title"><article className="creators-card">{FOTO_CRIADORES && <img className="creators-photo" src={FOTO_CRIADORES} alt={`Foto de ${CRIADORES.nomes}`} loading="lazy" />}<div><p className="eyebrow">Quem criou</p><h2 id="creators-title">{CRIADORES.nomes}</h2>{CRIADORES.apresentacao.filter(preenchido).map(l => <p key={l}>{l}</p>)}{preenchido(INSTAGRAM) && <a className="creators-link" href={instagramUrl()} target="_blank" rel="noreferrer"><Instagram size={16} aria-hidden="true" /> {INSTAGRAM}</a>}</div></article></section>}
      {MOSTRAR_DEPOIMENTOS && DEPOIMENTOS.length > 0 && <section className="section page-width"><div className="section-heading"><p className="eyebrow">Depoimentos</p><h2>Quem já usou conta como foi.</h2></div><div className="testimonials-grid">{DEPOIMENTOS.slice(0, 3).map(d => <article className="testimonial" key={d.nome}><p>“{d.texto}”</p><div className="testimonial-author">{d.foto && <img src={d.foto} alt={d.nome} loading="lazy" />}<span><strong>{d.nome}</strong><br />{d.cidade}</span></div></article>)}</div></section>}
      <section className="section offer-section" id="oferta" ref={offerRef}><div className="page-width"><div className="offer-layout"><div className="offer-intro"><p className="eyebrow">Um começo mais tranquilo</p><h2>Prepare o enxoval. Preserve a sua paz.</h2><p>Uma escolha pequena hoje. Até R$ 4.000* a menos em coisas que ficariam na caixa. E muito mais leveza para receber o seu bebê.</p><p className="offer-list-title">O que você recebe</p><ul className="feature-list">{offerItems.map(item => <li key={item}><Check aria-hidden="true" /><span>{item}</span></li>)}</ul></div><article className="price-card" aria-labelledby="price-title"><span className="price-badge">Acesso anual</span><span className="price-prefix" id="price-title">Seu enxoval mais leve por</span><div className="price">{offer.priceLabel}</div><p className="installments">Pagamento único · {offer.accessMonths} meses de acesso · sem renovação automática</p>{offer.installmentsLabel && <p className="installments">{offer.installmentsLabel}</p>}<p className="price-anchor">Menos do que uma única peça do Anti-Enxoval.*</p><Button variant="purchase" onClick={purchase}>{purchaseLabel} <ArrowRight /></Button><p className="payment-micro"><LockKeyhole aria-hidden="true" /> Pagamento 100% seguro</p><div className="price-seals"><span><Smartphone aria-hidden="true" /> Acesso imediato</span><span><CalendarCheck aria-hidden="true" /> {offer.accessMonths} meses de acesso</span><span><ShieldCheck aria-hidden="true" /> Garantia de {offer.guaranteeDays} dias</span></div></article></div><p className="offer-note">{savingsNote}</p></div></section>
      <section className="section page-width"><div className="guarantee"><div className="guarantee-icon" aria-hidden="true"><ShieldCheck /><span>{offer.guaranteeDays}</span></div><div><p className="eyebrow">Garantia paz de mãe</p><h2 className="mt-3">Garantia incondicional de {offer.guaranteeDays} dias</h2><p>Entre no app, faça a calculadora de roupas e passe o olho no Anti-Enxoval. Se em {offer.guaranteeDays} dias você achar que não é para você, devolvemos 100% do valor. Sem perguntas.</p><p>O acesso ao app é encerrado quando o reembolso é feito.</p></div></div></section>
      <section className="section faq-section"><div className="page-width"><div className="section-heading"><p className="eyebrow">Pode perguntar, mãe</p><h2>Para deixar o coração mais tranquilo.</h2></div><Accordion type="single" collapsible className="faq">{faq.map((item, i) => <AccordionItem key={item.q} value={`faq-${i}`}><AccordionTrigger className="faq-question">{item.q}</AccordionTrigger><AccordionContent className="faq-answer">{item.a}</AccordionContent></AccordionItem>)}</Accordion></div></section>
    </main>
    <footer className="site-footer"><div className="page-width footer-content"><div><Brand footer /><p className="footer-message">Feito com carinho por pais que entendem a sua rotina.</p><p className="footer-disclaimer">Este material é informativo e não substitui o acompanhamento do pediatra e do obstetra. Preços citados são estimativas.</p></div><div className="footer-info">{preenchido(EMAIL_SUPORTE) && <p>Suporte: <a href={`mailto:${EMAIL_SUPORTE}`}>{EMAIL_SUPORTE}</a></p>}{preenchido(RAZAO_SOCIAL_CNPJ) && <p>{RAZAO_SOCIAL_CNPJ}</p>}{preenchido(INSTAGRAM) && <p><a href={instagramUrl()} target="_blank" rel="noreferrer">{INSTAGRAM}</a></p>}<p className="footer-copyright">© 2026 Enxoval Minimalista. Todos os direitos reservados.</p></div><div className="footer-links"><Link to="/termos">Termos de uso</Link><Link to="/privacidade">Política de privacidade</Link><button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>Configurar cookies</button></div></div></footer>
    <div className={`mobile-bar ${showBar ? "visible" : ""}`} aria-hidden={!showBar}><div><span className="mobile-bar-label">Acesso anual · pagamento único</span><strong>{offer.priceLabel}</strong></div><Button variant="purchase" onClick={purchase} tabIndex={showBar ? 0 : -1}>Quero meu acesso</Button></div>
    <Dialog open={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}><DialogContent><DialogTitle>Seu enxoval mais leve está chegando</DialogTitle><DialogDescription className="leading-relaxed">As compras ainda não estão disponíveis nesta página. O link de pagamento será disponibilizado em breve.</DialogDescription><Button variant="navigation" onClick={() => setDialog(null)}>Voltar à página</Button></DialogContent></Dialog>
  </>;
}
