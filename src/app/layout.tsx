import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, Playfair_Display } from "next/font/google";
import { BranchProvider } from "@/components/branch/BranchProvider";
import { BranchSelectModal } from "@/components/branch/BranchSelectModal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { OrganizationSchema } from "@/components/seo/Schema";
import { siteConfig } from "@/config/site";
import { siteDescription, siteKeywords } from "@/lib/branch";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  style: ["normal", "italic"],
});

const commonDescription = siteDescription(null);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | SAP Training Institute – ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: commonDescription,
  keywords: siteKeywords(null),
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} – ${siteConfig.tagline}`,
    description: commonDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#2056c3",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable} ${playfair.variable}`}>
      {/* Browser extensions (e.g. ColorZilla) inject attributes on <body>. */}
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <BranchProvider>
          <OrganizationSchema branchId={null} />
          <ScrollProgress />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
          <BranchSelectModal />
        </BranchProvider>
      </body>
    </html>
  );
}
