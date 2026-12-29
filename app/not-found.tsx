"use client";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LanguageProvider, usePortfolio } from "@/components/LanguageProvider";
export default function NotFound() {
  return (
    <LanguageProvider>
      <MissingPage />
    </LanguageProvider>
  );
}

function MissingPage() {
  const { t } = usePortfolio();
  return (
    <main className="missing wrap">
      <code>404</code>
      <h1>{t.missing}</h1>
      <Link href="/" className="btn primary">
        <ArrowLeft />
        {t.home}
      </Link>
    </main>
  );
}
