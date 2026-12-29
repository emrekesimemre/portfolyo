import Script from "next/script";
import { analyticsToken } from "./analytics";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { dictionary, profile } from "@/data/portfolio";
import "./globals.css";

const sans = Inter({ subsets: ["latin", "latin-ext"], variable: "--inter" });
const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--jetbrains",
});
const title = `${profile.name} — ${profile.role}`;
const description = dictionary.tr.description;

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title,
  description,
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/share.png"],
  },
  openGraph: {
    title,
    description,
    images: [{ url: "/share.png", width: 1200, height: 630, alt: title }],
    type: "profile",
    url: profile.url + "/",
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
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${sans.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        {children}
        {analyticsToken && (
          <Script
            type="module"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
          />
        )}
      </body>
    </html>
  );
}
