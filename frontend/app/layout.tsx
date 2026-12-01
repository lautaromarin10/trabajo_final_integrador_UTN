import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import { cn } from "@/lib/utils";
import Header from "@/components/globals/Header";
import { Providers } from "./Providers";
import { generateMetadata } from "@/utils/globals/generateMetadata";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = generateMetadata({
  title: "Lumatha Hotel",
  description: "Tus próximas vacaciones son en Lumatha Hotel",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <Providers>
      <html
        lang="es"
        className={cn("h-full", "antialiased", "font-sans", inter.variable)}
      >
        <body className="">
          <Header />
          <main>{children}</main>
        </body>
      </html>
    </Providers>
  );
}
