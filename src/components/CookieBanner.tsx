import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const purposes: Purpose[] = ["analytics", "advertising"];
export const OPEN_COOKIE_SETTINGS = "open-cookie-settings";

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [gpc, setGpc] = useState(false);
  const [sel, setSel] = useState<Record<Purpose, boolean>>({ analytics: false, advertising: false });

  const sync = () => setSel({ analytics: readChoice("analytics") === "granted", advertising: readChoice("advertising") === "granted" });
  useEffect(() => {
    setGpc((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    sync();
    if (purposes.some(p => readChoice(p) === null)) setOpen(true);
    const openSettings = () => { sync(); setSettings(true); setOpen(true); };
    window.addEventListener(OPEN_COOKIE_SETTINGS, openSettings);
    const off = onConsentChange(sync);
    return () => { window.removeEventListener(OPEN_COOKIE_SETTINGS, openSettings); off(); };
  }, []);
  useEffect(() => { if (open) document.getElementById("cookie-banner")?.focus(); }, [open]);
  if (!open) return null;

  const all = (choice: "granted" | "denied") => { saveChoices({ analytics: choice, advertising: choice }); setOpen(false); setSettings(false); };
  const save = () => { saveChoices({ analytics: sel.analytics ? "granted" : "denied", advertising: sel.advertising ? "granted" : "denied" }); setOpen(false); setSettings(false); };

  return (
    <div id="cookie-banner" className="cookie-banner" role="region" aria-label="Aviso de cookies" tabIndex={-1}>
      <p>Contamos as visitas sem cookies. Se você aceitar, também medimos cliques e usamos cookies de publicidade para entender quais anúncios trazem visitantes. <Link to="/privacidade">Política de privacidade</Link></p>
      {settings && (
        <div className="cookie-settings">
          {gpc && <p className="cookie-gpc">Seu navegador enviou um sinal de privacidade, que vale como recusa.</p>}
          <div className="cookie-row"><span><strong>Necessários</strong> · sempre ativos</span></div>
          <label className="cookie-row"><span>Análise, fornecida pela Lovable</span><Switch checked={sel.analytics && !gpc} disabled={gpc} onCheckedChange={v => setSel(s => ({ ...s, analytics: v }))} /></label>
          <label className="cookie-row"><span>Publicidade, fornecida pela Meta</span><Switch checked={sel.advertising && !gpc} disabled={gpc} onCheckedChange={v => setSel(s => ({ ...s, advertising: v }))} /></label>
          <Button variant="navigation" onClick={save}>Salvar escolhas</Button>
        </div>
      )}
      <div className="cookie-actions">
        <Button variant="navigation" onClick={() => all("granted")}>Aceitar todos</Button>
        <Button variant="navigation" onClick={() => all("denied")}>Recusar todos</Button>
        {!settings && <Button variant="link" className="h-auto p-0" onClick={() => setSettings(true)}>Configurar cookies</Button>}
      </div>
    </div>
  );
}
