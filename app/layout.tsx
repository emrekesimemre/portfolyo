import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import { dictionary, profile } from "@/data/portfolio";
import "./globals.css";

const sans = Inter({ subsets: ["latin", "latin-ext"], variable: "--inter" });
const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--jetbrains",
});
const title = `${profile.name} — ${profile.role}`;
const description = dictionary.tr.intro;

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "profile",
    url: profile.url,
    locale: "tr_TR",
  },
  robots: { index: true, follow: true },
};

const initTheme = `(()=>{let d=matchMedia('(prefers-color-scheme: dark)').matches;
try{const t=localStorage.getItem('theme');if(t)d=t==='dark'}catch{}
document.documentElement.classList.toggle('dark',d)})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
