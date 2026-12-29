import type { Metadata } from "next";
import { generateMetadata } from "@globals/utils/generateMetadata";
import Header from "@globals/components/Header";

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
