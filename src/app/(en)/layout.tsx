import Shell from "@/i18n/Shell";
import { en } from "@/i18n/dict/en";
import { latin } from "@/i18n/fonts/latin";
import { makeMetadata } from "@/i18n/seo";

export { viewport } from "@/i18n/seo";
export const metadata = makeMetadata("en", en);

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <Shell locale="en" dict={en} fonts={latin}>
      {children}
    </Shell>
  );
}
