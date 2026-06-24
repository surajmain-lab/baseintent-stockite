import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Baseintent",
  description: "Baseintent — autonomous AI investment research.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        {/* Material Symbols Outlined — loaded exactly as in the imported
            ui_kits/platform/index.html reference. Manrope/Inter are pulled in
            transitively via globals.css's import of the root styles.css ->
            tokens/fonts.css chain (which uses the Google Fonts CSS2
            variable-font API to support the custom Manrope 520 weight —
            next/font/google's static subsetting would not reliably support
            that arbitrary weight, so it's intentionally not used here). */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
