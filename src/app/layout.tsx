import type { Metadata } from "next";
import { Bricolage_Grotesque, Sora } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["700", "800"],
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.businessName} | The Ultimate Luxury Experience`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description: `Luxury party bus rentals across Cape Cod for weddings, birthdays, brewery tours, and every night worth remembering. ${siteConfig.stats.years} years in business.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${sora.variable}`}>
      <head>
        {siteConfig.gtmId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${siteConfig.gtmId}');`,
            }}
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: siteConfig.businessName,
              description: `Luxury party bus rentals across Cape Cod`,
              telephone: siteConfig.phone,
              email: siteConfig.email,
              address: {
                "@type": "PostalAddress",
                addressLocality: siteConfig.address.city,
                addressRegion: siteConfig.address.state,
                postalCode: siteConfig.address.zip,
              },
              areaServed: siteConfig.serviceArea,
              url: siteConfig.primaryDomain
                ? `https://${siteConfig.primaryDomain}`
                : undefined,
            }),
          }}
        />
      </head>
      <body className="min-h-screen font-body">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
