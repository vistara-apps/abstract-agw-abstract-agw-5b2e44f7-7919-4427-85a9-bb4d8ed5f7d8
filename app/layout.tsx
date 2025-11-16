import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abstract Correlation Matrix",
  description: "Visualize crypto asset correlations to Bitcoin and custom tokens on Abstract L2",
  keywords: ["crypto", "correlation", "bitcoin", "abstract", "blockchain"],
  openGraph: {
    title: "Abstract Correlation Matrix",
    description: "Visualize crypto asset correlations to Bitcoin and custom tokens",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
