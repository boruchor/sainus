import type { Metadata, Viewport } from "next";
import "@fontsource-variable/onest/wght.css";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "Сайн ус",
  description: "Цэвэр усны бүрэн шийдэл",
};

export const viewport: Viewport = {
  themeColor: "#161e73",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" suppressHydrationWarning>
      <body>
        <noscript>
          <style>{`[data-preloader]{display:none!important}*{animation:none!important}`}</style>
        </noscript>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
