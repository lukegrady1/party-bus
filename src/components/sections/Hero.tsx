"use client";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, User, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <header className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/home/hero.jpg"
          alt="Luxury Party Bus Interior"
          fill
          className="object-cover brightness-[0.4]"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      </div>
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 md:px-6">
        <div className="max-w-4xl space-y-8">
          <FadeIn>
            <h1 className="font-headline text-4xl md:text-[72px] font-extrabold leading-none tracking-tight">
              The party starts <br />
              <span className="text-primary-container">when the doors close.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="font-body text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Luxury party bus rentals across Cape Cod for weddings, birthdays, brewery tours, and every night worth remembering.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button variant="primary" size="lg" href="/contact">
                Book Your Ride
              </Button>
              <Button variant="secondary" size="lg" href="/fleet">
                View the Fleet
              </Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.3}>
            <div className="flex items-center gap-6 text-on-surface-variant/60 font-body text-sm font-semibold tracking-[0.05em] pt-8">
              <span className="flex items-center gap-2">
                <ShieldCheck size={18} /> Fully insured
              </span>
              <span className="flex items-center gap-2">
                <User size={18} /> Professional chauffeurs
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={18} /> Serving all of Cape Cod
              </span>
            </div>
          </FadeIn>
        </div>
      </div>
    </header>
  );
}
