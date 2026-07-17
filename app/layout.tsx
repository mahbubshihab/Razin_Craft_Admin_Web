import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RazinCraft Admin",
  description: "Administrative console for RazinCraft Official Gaming Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased font-sans"
    >
      <body className="min-h-full flex flex-col bg-[#0d0d0f]">
        {children}
      </body>
    </html>
  );
}
