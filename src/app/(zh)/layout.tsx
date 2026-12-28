import Shell from "@/i18n/Shell";
import { zh } from "@/i18n/dict/zh";
import { zhFonts } from "@/i18n/fonts/zh";
import { makeMetadata } from "@/i18n/seo";

export { viewport } from "@/i18n/seo";
export const metadata = makeMetadata("zh", zh);

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Shell locale="zh" dict={zh} fonts={zhFonts}>
      {children}
    </Shell>
  );
}
