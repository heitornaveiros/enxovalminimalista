import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Sprout } from "lucide-react";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="legal page-width">
      <Link to="/" className="brand"><Sprout aria-hidden="true" /><span className="brand-name">Enxoval Minimalista</span></Link>
      <h1>{title}</h1>
      <p className="legal-updated">Texto-base. Revise com um profissional antes de publicar a versão final.</p>
      {children}
      <Link to="/" className="legal-back">← Voltar para a página</Link>
    </main>
  );
}
