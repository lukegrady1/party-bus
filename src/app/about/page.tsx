import type { Metadata } from "next";
import Image from "next/image";
import { ShieldCheck, BadgeCheck, Sparkles } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <div className="pt-32">
      <section className="max-w-[1280px] mx-auto px-5 md:px-6 mb-[120px]">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 relative group">
              <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full opacity-30 group-hover:opacity-50 transition-opacity" />
              <Image src="/images/about/hero.jpg" alt="Luxury Party Bus on Cape Cod" width={800} height={500} className="rounded-xl w-full h-[500px] object-cover relative z-10 shadow-2xl" sizes="(max-width: 768px) 100vw, 58vw" />
            </div>
            <div className="md:col-span-5 flex flex-col gap-6">
              <span className="text-primary font-body text-sm font-semibold tracking-widest uppercase">Our Story</span>
              <h1 className="font-headline text-4xl md:text-[72px] font-extrabold tracking-tight leading-none">Born on the <span className="text-primary">Shore.</span></h1>
              <p className="text-lg text-on-surface-variant leading-relaxed">
                What started as a single vintage limousine in Hyannis has grown into Cape Cod&apos;s premier luxury transit fleet. Locally owned and operated, we saw a need for group transportation that didn&apos;t just move people, but enhanced the entire experience.
              </p>
              <p className="text-on-surface-variant/80 leading-relaxed">
                Our mission is simple: provide safe, premium, and unforgettable journeys across the Cape. From weddings in Chatham to night outs in Provincetown, we treat every ride like a main event.
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="bg-surface-container-low py-24 mb-[120px]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-6">
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
              <div className="glass-card p-10 rounded-xl flex flex-col items-center text-center gap-4 hover:-translate-y-2 transition-transform h-full">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <ShieldCheck size={36} className="text-primary" />
                </div>
                <h3 className="font-headline text-[32px] font-bold leading-[1.2]">Licensed &amp; Insured</h3>
                <p className="text-on-surface-variant leading-relaxed">Complete peace of mind with full commercial insurance and state-certified licensing for every vehicle.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="glass-card p-10 rounded-xl flex flex-col items-center text-center gap-4 hover:-translate-y-2 transition-transform h-full">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <BadgeCheck size={36} className="text-primary" />
                </div>
                <h3 className="font-headline text-[32px] font-bold leading-[1.2]">Professional Chauffeurs</h3>
                <p className="text-on-surface-variant leading-relaxed">Our drivers aren&apos;t just operators; they are local experts trained in safety, discretion, and premium hospitality.</p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="glass-card p-10 rounded-xl flex flex-col items-center text-center gap-4 hover:-translate-y-2 transition-transform h-full">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <Sparkles size={36} className="text-primary" />
                </div>
                <h3 className="font-headline text-[32px] font-bold leading-[1.2]">Spotless &amp; Maintained</h3>
                <p className="text-on-surface-variant leading-relaxed">Every bus undergoes a rigorous 50-point safety check and deep sanitation before every single booking.</p>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-6 mb-[120px]">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5">
              <h2 className="font-headline text-5xl font-bold mb-8 tracking-tight leading-tight">Serving All of <span className="text-primary">Cape Cod.</span></h2>
              <div className="flex flex-wrap gap-3 mb-8">
                {["Bourne", "Falmouth", "Hyannis", "Chatham", "Provincetown", "Sandwich", "Yarmouth"].map((town) => (
                  <span key={town} className="px-4 py-2 rounded-full border border-outline/20 text-on-surface-variant font-body text-sm font-semibold hover:bg-primary/10 transition-colors">{town}</span>
                ))}
              </div>
              <p className="text-on-surface-variant leading-relaxed">{siteConfig.serviceAreaExtended}</p>
            </div>
            <div className="md:col-span-7">
              <div className="relative w-full aspect-video rounded-xl overflow-hidden glass-card">
                <Image src="/images/about/map.jpg" alt="Cape Cod service area map" fill className="object-cover opacity-60 mix-blend-luminosity" sizes="(max-width: 768px) 100vw, 58vw" />
                <div className="absolute inset-0 bg-gradient-to-r from-surface to-transparent" />
                <div className="absolute top-1/4 left-1/3 w-4 h-4 bg-primary rounded-full animate-pulse coral-glow" />
                <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-primary rounded-full animate-pulse coral-glow" style={{ animationDelay: "0.5s" }} />
                <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-primary rounded-full animate-pulse coral-glow" style={{ animationDelay: "1s" }} />
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="max-w-[1280px] mx-auto px-5 md:px-6 mb-24">
        <FadeIn>
          <div className="bg-primary-container p-12 md:p-20 rounded-3xl text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative z-10 flex flex-col items-center gap-8">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-primary tracking-tight leading-tight">Ready to elevate your event?</h2>
              <p className="text-lg text-on-primary/80 max-w-2xl leading-relaxed">
                Join the hundreds of groups who have discovered the best way to travel the Cape. Secure your date today.
              </p>
              <div className="flex flex-col md:flex-row gap-4">
                <Button variant="white" size="lg" href="/contact">Check Availability</Button>
                <a href="/fleet" className="border-2 border-surface text-surface px-10 py-4 rounded-full font-body text-sm font-semibold tracking-[0.05em] uppercase hover:bg-surface hover:text-on-surface transition-all text-center">View Our Fleet</a>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
