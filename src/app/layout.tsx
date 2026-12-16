import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dolce Arte | Fernando Quilindo — Editorial Wedding & Fashion Photography Dublin",
  description:
    "Rated 4.9★ in Dublin 4. Italian-inspired luxury wedding photography, couture fashion editorials, and brand storytelling by Fernando Quilindo.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#7A1F33] selection:text-[#FAF7F2]">
        {children}
      </body>
    </html>
  );
}
