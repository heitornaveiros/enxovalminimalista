import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Check, X, Sprout, Heart, ShieldCheck, LockKeyhole, Infinity, Smartphone, Leaf, ListChecks, Headphones, Backpack, CircleMinus, Sparkles, Table2, Calculator, RefreshCw, CheckSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import heroAsset from "@/assets/enxoval-hero.png.asset.json";
import { offer, brl } from "@/lib/offer";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Enxoval Minimalista | Tudo o que seu bebê precisa, sem excessos" },
    { name: "description", content: "Monte um enxoval completo e elegante, economize até R$ 4.000 e viva a gestação com leveza. Planilha, guia e bônus por R$ 37." },
    { property: "og:title", content: "Enxoval Minimalista | Menos excessos, mais carinho" },
    { property: "og:description", content: "O guia prático de pais de segunda viagem para um enxoval completo, sem desperdícios. Acesso por R$ 37 e 7 dias de garantia." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const traditional = ["Listas de 180 a 250 itens empurrados por comissão de lojas", "Roupas caras e desconfortáveis perdidas em 2 semanas", "Quarto entulhado de coisas que só acumulam poeira", "Gasto médio desnecessário de R$ 6.000 a R$ 12.000", "Ansiedade e sensação de estar esquecendo algo vital"];
const minimal = ["Lista enxuta, prática, elegante e testada na vida real", "Calculadora inteligente de roupinhas por estação", "Conforto para o bebê e praticidade para os pais de madrugada", `Economia de até ${brl(offer.potentialSavings)} com o indispensável`, "Paz mental para curtir a gestação com tudo pronto"];
const pillars = [
  { icon: ListChecks, number: "01 · Organização", title: "Planilha & checklist interativo", text: "Tudo separado por categoria: roupas, higiene, sono, passeio e amamentação. Com calculadora de quantidades por tamanho: RN, P, M e G.", tag: "Ajustado ao frio ou ao calor" },
  { icon: CircleMinus, number: "02 · Compras conscientes", title: "O guia do anti-enxoval", text: "Os 15 itens mais inúteis do mercado infantil. Uma lista honesta do que você pode riscar antes de gastar um único centavo.", tag: "Menos compras, mais economia" },
  { icon: Headphones, number: "03 · Experiência real", title: "Áudios de mãe para mãe", text: "Conversas rápidas de 3 a 5 minutos sobre o que salva a rotina do puerpério — e o que é apenas uma boa propaganda.", tag: "Direto ao ponto, com carinho" },
  { icon: Backpack, number: "04 · Bônus especial", title: "Mala da maternidade", text: "A lista exata para você, seu acompanhante e seu bebê. Nada de carregar malas gigantescas ou esquecer o que importa.", tag: "Um cuidado a mais para você" },
];
const sheetFeatures = [
  { icon: Table2, title: "Checklist inteligente por categoria", text: "Roupas, higiene, sono, passeio e amamentação organizados em abas claras. Você marca o que já tem e vê exatamente o que falta." },
  { icon: Calculator, title: "Calculadora de quantidades", text: "Informe a estação do nascimento e a planilha calcula sozinha quantos bodies, macacões e fraldas o seu bebê realmente vai usar nos tamanhos RN, P, M e G." },
  { icon: RefreshCw, title: "Atualiza com a sua rotina", text: "Comprou algo? Ganhou de presente? A planilha recalcula tudo na hora e mostra seu progresso até o enxoval estar 100% pronto." },
  { icon: CheckSquare, title: "Filtro anti-excesso", text: "Cada item vem marcado como essencial, útil ou dispensável — para você nunca mais duvidar se aquela compra vale a pena." },
];
const sheetPreview = [
  { label: "Body manga curta RN", qty: "6 un.", done: true },
  { label: "Macacão pé aberto P", qty: "4 un.", done: true },
  { label: "Fralda de boca", qty: "8 un.", done: false },
  { label: "Manta de algodão", qty: "2 un.", done: false },
];
const faq = [
  { q: "O que significa ter um enxoval minimalista? Não vai faltar nada?", a: "Pelo contrário! Significa ter exatamente tudo o que o bebê precisa, com qualidade e conforto, sem gastar com excessos inúteis que ficam esquecidos no armário." },
  { q: "Serve para bebês que vão nascer no frio ou no calor?", a: "Sim! A calculadora ajusta automaticamente as peças de acordo com a estação do nascimento, para que o seu bebê tenha conforto em qualquer época do ano." },
  { q: "Quando devo começar a montar o enxoval?", a: "O ideal é entre a 16ª e a 28ª semana, mas o guia ajuda mesmo quem já está na reta final e precisa filtrar o que falta." },
  { q: "Como eu recebo o acesso?", a: "Imediatamente após a confirmação do pagamento, você recebe o link no seu e-mail e WhatsApp para acessar no celular, tablet ou computador." },
];
function Brand({ footer = false }: { footer?: boolean }) { return <div className={`brand ${footer ? "footer-brand" : ""}`}><Sprout aria-hidden="true" /><div><span className="brand-name">Enxoval Minimalista</span>{!footer && <span className="brand-tagline">Guia prático por pais de 2ª viagem</span>}</div></div>; }
function scrollToOffer() { document.getElementById("oferta")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }
function Index() {
  const [dialog, setDialog] = useState<"checkout" | "terms" | "privacy" | null>(null);
  const purchase = () => { if (offer.checkoutUrl) { window.location.assign(offer.checkoutUrl); } else { setDialog("checkout"); } };
  return <>
    <header className="site-header page-width"><Brand /><div className="header-actions"><span className="header-note"><Heart size={13} /> Feito por pais. Pensado para você.</span><Button variant="navigation" className="header-button" onClick={scrollToOffer}>Garantir meu acesso <ArrowRight /></Button></div></header>
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-photo" src={heroAsset.url} alt="Guia Enxoval Minimalista no tablet e checklist no celular, com roupinhas, sapatinhos e tecido sálvia" fetchPriority="high" />
        <div className="hero-content page-width"><div className="hero-copy">
          <div className="eyebrow hero-badge"><Sparkles size={12} /> O guia definitivo para mães de primeira viagem</div>
          <h1 id="hero-title">Mais da metade do que as lojas colocam na sua lista só serve para <em>acumular poeira e esvaziar o seu bolso.</em></h1>
          <p className="hero-description">Monte um enxoval minimalista, elegante e completo comprando apenas o que é realmente útil. <strong>Economize até R$ 4.000</strong>, deixe a ansiedade para trás e tenha a certeza de que nada essencial vai faltar.</p>
          <Button variant="purchase" className="hero-cta" onClick={scrollToOffer}>Quero o Enxoval Minimalista por apenas {brl(offer.price)} <ArrowRight /></Button>
          <div className="hero-micro"><span><Check /> Acesso imediato no celular</span><span><Check /> Planilha interativa + guia em PDF</span><span><Check /> 7 dias de garantia incondicional</span></div>
        </div></div>
        <p className="photo-caption">Menos excessos. Mais espaço para o que importa.</p>
      </section>
      <div className="benefit-strip"><div className="benefits page-width"><div className="benefit"><Leaf /><span>Até R$ 4.000 de economia</span></div><div className="benefit"><Heart /><span>Criado por pais de segunda viagem</span></div><div className="benefit"><ShieldCheck /><span>7 dias para experimentar sem risco</span></div></div></div>
      <section className="section page-width"><div className="story-layout"><div className="story-intro"><span className="eyebrow">De pais para pais</span><h2>Nós já estivemos exatamente <em>onde você está hoje...</em></h2><div className="story-signature"><Heart /><span>Uma segunda viagem.<br />Uma nova forma de preparar o ninho.</span></div></div><div className="story-text"><p>Na espera do nosso primeiro filho, nós éramos aquele casal perdido em lojas de shopping, olhando listas intermináveis de 200 itens recomendadas pela internet. Compramos carrinho trambolho, dezenas de roupinhas que ele perdeu em 10 dias e aparelhos caros que nunca saíram da caixa.</p><p>Agora, esperando nosso segundo bebê, adotamos o minimalismo na prática: reunimos toda a experiência do que realmente funciona na rotina com um recém-nascido e criamos um método simples para <strong>você ter tudo o que precisa, sem entulhar a casa.</strong></p></div></div></section>
      <section className="section contrast-section"><div className="page-width"><div className="section-heading"><span className="eyebrow">Uma escolha que muda tudo</span><h2>O mesmo amor. <em>Muito menos excessos.</em></h2><p>Um enxoval completo não precisa ser uma lista interminável.</p></div><div className="comparison-grid"><article className="comparison-card"><span className="comparison-label">O que te vendem</span><h3>A cilada do enxoval tradicional</h3><ul className="feature-list">{traditional.map(item => <li key={item}><X /><span>{item}</span></li>)}</ul></article><article className="comparison-card positive"><span className="comparison-label text-primary">O que você realmente precisa</span><h3>O método Enxoval Minimalista</h3><ul className="feature-list">{minimal.map(item => <li key={item}><Check /><span>{item}</span></li>)}</ul></article></div></div></section>
      <section className="section page-width"><div className="section-heading"><span className="eyebrow">Seu ninho, pronto com leveza</span><h2>Tudo para começar. <em>Nada para acumular.</em></h2><p>Quatro cuidados que acompanham você da primeira compra à maternidade.</p></div><div className="pillars-grid">{pillars.map(p => <article className="pillar" key={p.number}><div className="pillar-icon"><p.icon size={24} strokeWidth={1.4} /></div><span className="pillar-number">{p.number}</span><h3>{p.title}</h3><p>{p.text}</p><span className="pillar-tag">{p.tag}</span></article>)}</div></section>
      <section className="section sheet-section"><div className="page-width"><div className="sheet-layout"><div className="sheet-intro"><span className="eyebrow"><Table2 size={14} /> A estrela do pacote</span><h2>A planilha que faz o <em>trabalho pesado por você.</em></h2><p>Nada de listas genéricas copiadas da internet. A nossa planilha interativa pensa por você: calcula quantidades, acompanha o que já foi comprado e mostra, em tempo real, o quanto falta para o enxoval ficar pronto — sem um item a mais, sem um item a menos.</p><ul className="feature-list">{sheetFeatures.map(f => <li key={f.title}><f.icon /><span><strong>{f.title}.</strong> {f.text}</span></li>)}</ul></div><div className="sheet-mock" aria-hidden="true"><div className="sheet-mock-header"><span /><span /><span /></div><div className="sheet-mock-title"><Table2 size={15} /> Enxoval do bebê · Roupas</div><div className="sheet-mock-progress"><div className="sheet-mock-progress-bar" /></div><p className="sheet-mock-progress-label">68% do enxoval pronto</p>{sheetPreview.map(row => <div className="sheet-mock-row" key={row.label}><span className={`sheet-mock-check ${row.done ? "done" : ""}`}>{row.done && <Check size={11} />}</span><span className="sheet-mock-label">{row.label}</span><span className="sheet-mock-qty">{row.qty}</span></div>)}<p className="sheet-mock-foot">Quantidades calculadas para nascimento no outono</p></div></div></div></section>
      <section className="section offer-section" id="oferta"><div className="page-width"><div className="offer-layout"><div className="offer-intro"><span className="eyebrow"><Sprout size={15} /> Um começo mais tranquilo</span><h2>Prepare o enxoval.<br /><em>Preserve a sua paz.</em></h2><p>Uma pequena escolha hoje. Milhares de reais economizados e muito mais leveza para receber o seu bebê.</p><ul className="feature-list">{["Planilha & checklist interativo", "Guia do anti-enxoval: 15 itens para evitar", "Áudios rápidos com dicas de pais", "Bônus: checklist da mala da maternidade"].map(item => <li key={item}><Check /><span>{item}</span></li>)}</ul></div><article className="price-card"><span className="price-badge">OFERTA ESPECIAL PARA GESTANTES</span><p className="old-price">De <s>{brl(offer.originalPrice)}</s></p><span className="price-prefix">Seu enxoval mais leve por apenas</span><div className="price"><span>R$</span>{offer.price},00</div><p className="installments">à vista ou {offer.installments}x de {brl(offer.installmentPrice)}</p><p className="price-anchor">Menos do que um macacão que o bebê<br />usaria por apenas uma semana.</p><Button variant="purchase" onClick={purchase}>Quero meu Enxoval Minimalista agora <ArrowRight /></Button><p className="payment-micro"><LockKeyhole /> Pagamento 100% seguro</p><div className="price-seals"><span><Smartphone /> Acesso imediato</span><span><Infinity /> Acesso vitalício</span><span><ShieldCheck /> Garantia de 7 dias</span></div></article></div></div></section>
      <section className="section page-width"><div className="guarantee"><div className="guarantee-icon"><ShieldCheck /><span>{offer.guaranteeDays}</span></div><div><span className="eyebrow">Garantia paz de mãe</span><h2 className="mt-3">Teste por 7 dias. Se não economizar pelo menos R$ 500, seu dinheiro de volta.</h2><p>Abra o material, use o checklist e compare com as listas tradicionais. Se você não sentir alívio imediato e a certeza de que vai economizar tempo e dinheiro, devolvemos 100% do seu valor com apenas 1 clique. Sem perguntas e sem ressentimentos.</p></div></div></section>
      <section className="section faq-section"><div className="page-width"><div className="section-heading"><span className="eyebrow">Pode perguntar, mãe</span><h2>Para deixar o coração <em>mais tranquilo.</em></h2></div><Accordion type="single" collapsible className="faq">{faq.map((item, i) => <AccordionItem key={item.q} value={`faq-${i}`}><AccordionTrigger className="faq-question">{item.q}</AccordionTrigger><AccordionContent className="faq-answer">{item.a}</AccordionContent></AccordionItem>)}</Accordion></div></section>
    </main>
    <footer className="site-footer"><div className="page-width footer-content"><div><Brand footer /><p className="footer-message">Feito com carinho por pais que entendem a sua rotina.</p></div><p className="footer-copyright">© 2026 Enxoval Minimalista. Todos os direitos reservados.</p><div className="footer-links"><Button asChild variant="link" className="h-auto p-0"><a href="#termos" onClick={e => { e.preventDefault(); setDialog("terms"); }}>Termos de uso</a></Button><Button asChild variant="link" className="h-auto p-0"><a href="#privacidade" onClick={e => { e.preventDefault(); setDialog("privacy"); }}>Política de privacidade</a></Button></div></div></footer>
    <Dialog open={dialog !== null} onOpenChange={open => { if (!open) setDialog(null); }}><DialogContent><DialogTitle>{dialog === "checkout" ? "Seu enxoval mais leve está chegando" : dialog === "terms" ? "Termos de uso" : "Política de privacidade"}</DialogTitle><DialogDescription className="leading-relaxed">{dialog === "checkout" ? "As compras ainda não estão disponíveis nesta página. O link de pagamento será disponibilizado em breve." : "Este documento ainda não foi disponibilizado pelo responsável pelo Enxoval Minimalista. Confira as condições completas antes de realizar uma compra."}</DialogDescription><Button variant="navigation" onClick={() => setDialog(null)}>Voltar à página</Button></DialogContent></Dialog>
  </>;
}
