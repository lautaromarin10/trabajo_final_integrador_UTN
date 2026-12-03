import type { Metadata } from "next";
import { generateMetadata } from "@/utils/globals/generateMetadata";
import Header from "@/components/globals/Header";

export const metadata: Metadata = generateMetadata({
  title: "Lumatha Hotel",
  description: "Tus próximas vacaciones son en Lumatha Hotel",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main>{children}</main>
    </>
  );
}
