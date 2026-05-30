"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/cn";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex justify-between items-center px-5 md:px-6 py-4 w-full max-w-[1280px] mx-auto">
          <Link
            href="/"
            className="font-headline text-[32px] font-bold tracking-tighter text-on-surface leading-[1.2]"
          >
            {siteConfig.businessName.toUpperCase()}
          </Link>

          <nav className="hidden md:flex gap-8 items-center">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "font-body text-sm font-semibold tracking-[0.05em] uppercase transition-colors duration-300",
                  pathname === item.href
                    ? "text-primary font-bold border-b-2 border-primary pb-1"
                    : "text-on-surface hover:text-primary"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-body text-sm font-semibold tracking-[0.05em] uppercase coral-glow hover:opacity-90 transition-all active:scale-95"
            >
              Book Your Ride
            </Link>
          </nav>

          <button
            className="md:hidden text-on-surface p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-surface/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 p-5 md:hidden">
          <button
            className="absolute top-6 right-6 text-on-surface"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "font-headline text-[32px] font-bold",
                pathname === item.href ? "text-primary" : "text-on-surface"
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="font-headline text-[32px] font-bold text-on-surface"
          >
            Contact
          </Link>
          <Link
            href="/faq"
            onClick={() => setMobileOpen(false)}
            className="font-headline text-[32px] font-bold text-on-surface"
          >
            FAQ
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 bg-primary-container text-on-primary-container font-body font-bold py-4 px-10 rounded-full coral-glow text-sm uppercase tracking-wider"
          >
            Book Your Ride
          </Link>
        </div>
      )}
    </>
  );
}
