import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@globals/styles/globals.css";
import { generateMetadata } from "@globals/utils/generateMetadata";
import { cn } from "cn";
import { Providers } from "./Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = generateMetadata({
  title: "Lumatha Hotel",
  description: "Tus próximas vacaciones son en Lumatha Hotel",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={cn("h-full", "antialiased", "font-sans", inter.variable)}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
