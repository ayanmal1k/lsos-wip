import Shell from "@/i18n/Shell";
import { ar } from "@/i18n/dict/ar";
import { arFonts } from "@/i18n/fonts/ar";
import { makeMetadata } from "@/i18n/seo";

export { viewport } from "@/i18n/seo";
export const metadata = makeMetadata("ar", ar);

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Shell locale="ar" dict={ar} fonts={arFonts}>
      {children}
    </Shell>
  );
}
