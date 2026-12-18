import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { getLocale, getTranslations } from "next-intl/server";
import "./portfolio.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("portfolio");
  const title = `Matheus Olivieri — ${t("role")}`;
  const description = t("description");

  return {
    metadataBase: new URL("https://matheusolivieri.me"),
    title,
    description,
    authors: [{ name: "Matheus Olivieri" }],
    openGraph: { title, description, type: "website" },
  };
}

export const viewport: Viewport = { themeColor: "#050507", colorScheme: "dark" };

export default async function Layout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={GeistSans.className} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
