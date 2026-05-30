import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest relative w-full pt-[120px] pb-12 border-t border-white/5">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-5 md:px-6 max-w-[1280px] mx-auto">
        <div className="space-y-6">
          <div className="font-headline text-[32px] font-bold text-on-surface leading-[1.2]">
            {siteConfig.businessName.toUpperCase()}
          </div>
          <p className="text-on-surface-variant text-base leading-relaxed">
            Providing premier luxury group transportation and mobile lounge
            experiences across all of Cape Cod and the South Shore.
          </p>
        </div>

        <div>
          <h4 className="font-body text-sm font-semibold tracking-[0.05em] uppercase text-on-surface mb-6">
            Navigation
          </h4>
          <ul className="space-y-4">
            {siteConfig.footerNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-on-surface-variant hover:text-on-surface transition-colors text-base"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-body text-sm font-semibold tracking-[0.05em] uppercase text-on-surface mb-6">
            Support
          </h4>
          <ul className="space-y-4">
            {siteConfig.footerSupport.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-on-surface-variant hover:text-on-surface transition-colors text-base"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-body text-sm font-semibold tracking-[0.05em] uppercase text-on-surface mb-6">
            Contact
          </h4>
          <div className="space-y-2 text-on-surface-variant text-base">
            <p>{siteConfig.address.full}</p>
            <p>
              <a href={siteConfig.phoneHref} className="hover:text-primary transition-colors">
                {siteConfig.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-primary transition-colors">
                {siteConfig.email}
              </a>
            </p>
          </div>
          <p className="text-on-surface-variant text-sm">
            Licensed {siteConfig.license}
          </p>
        </div>
      </div>

      <div className="mt-20 pt-8 border-t border-white/5 text-center px-5">
        <p className="font-body text-sm font-semibold tracking-[0.05em] text-on-surface-variant/50 uppercase">
          &copy; {new Date().getFullYear()} {siteConfig.businessName.toUpperCase()}. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
