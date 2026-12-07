import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrandEx Media — Building Brands. Creating Stories.",
  description:
    "Creative Agency, Event Management & Production Studio based in Visakhapatnam & serving IND & USA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark scroll-smooth antialiased">
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#050705] text-white selection:bg-[#C4E86D] selection:text-[#050705] flex flex-col"
      >
        {children}
      </body>
    </html>
  );
}
