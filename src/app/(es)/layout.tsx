import Shell from "@/i18n/Shell";
import { es } from "@/i18n/dict/es";
import { latin } from "@/i18n/fonts/latin";
import { makeMetadata } from "@/i18n/seo";

export { viewport } from "@/i18n/seo";
export const metadata = makeMetadata("es", es);

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Shell locale="es" dict={es} fonts={latin}>
      {children}
    </Shell>
  );
}
