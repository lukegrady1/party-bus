import type { Metadata } from "next";
import { CheckCircle2, XCircle, BadgeCheck, Timer, Sparkles, Map, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <div className="pt-40 pb-[120px]">
      <section className="px-5 md:px-6 max-w-[1280px] mx-auto mb-12">
        <FadeIn>
          <div className="flex flex-col md:flex-row gap-12 items-end">
            <div className="w-full md:w-2/3">
              <span className="inline-block py-1 px-3 bg-primary-container/10 text-primary-container rounded-full font-body text-sm font-semibold mb-6 uppercase tracking-widest">Pricing Transparency</span>
              <h1 className="font-headline text-[72px] font-extrabold tracking-tight leading-none mb-6">Simple, upfront pricing</h1>
            </div>
            <div className="w-full md:w-1/3">
              <p className="text-lg text-on-surface-variant leading-relaxed">No hidden fees, no surprise fuel surcharges. Just pure luxury and high-energy celebration tailored to your journey across the Cape.</p>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="py-12 px-5 md:px-6 max-w-[1280px] mx-auto">
        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Night Out */}
          <StaggerItem>
            <div className="glass-card p-10 rounded-[2rem] flex flex-col h-full">
              <h3 className="font-headline text-[32px] font-bold mb-2 leading-[1.2]">The Night Out</h3>
              <p className="text-on-surface-variant mb-8">Ideal for local birthdays, bachelor/ette dinners, or club hops.</p>
              <div className="mb-8">
                <span className="font-headline text-5xl font-extrabold">$250</span>
                <span className="font-body text-sm font-semibold text-on-surface-variant ml-1">/ hour</span>
              </div>
              <div className="vibe-bar mb-8 opacity-30" />
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary" /> 3-hour minimum booking</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary" /> Luxury sound &amp; light system</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary" /> Professional chauffeur</li>
                <li className="flex items-center gap-3 text-on-surface-variant"><XCircle size={20} className="text-outline" /> <span className="line-through">Red carpet arrival</span></li>
              </ul>
              <Button variant="secondary" className="w-full" href="/contact">Book Your Ride</Button>
            </div>
          </StaggerItem>

          {/* Celebration */}
          <StaggerItem>
            <div className="bg-surface-container-high p-10 rounded-[2rem] flex flex-col h-full relative overflow-hidden border-2 border-primary-container coral-glow scale-105 z-10">
              <div className="absolute top-6 right-6 bg-primary-container text-on-primary-container px-4 py-1 rounded-full font-body text-sm font-semibold uppercase tracking-wider">Most Popular</div>
              <h3 className="font-headline text-[32px] font-bold mb-2 leading-[1.2]">The Celebration</h3>
              <p className="text-on-surface-variant mb-8">The quintessential Cape experience for weddings and major events.</p>
              <div className="mb-8">
                <span className="font-headline text-5xl font-extrabold text-primary-container">$1,200</span>
                <span className="font-body text-sm font-semibold text-on-surface-variant ml-1">/ 6-hour block</span>
              </div>
              <div className="vibe-bar mb-8" />
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center gap-3"><BadgeCheck size={20} className="text-primary-container" /> <span className="font-bold">Priority scheduling</span></li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary-container" /> Unlimited stops within zone</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary-container" /> Ice &amp; glassware provided</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary-container" /> Custom route planning</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary-container" /> Red carpet arrival</li>
              </ul>
              <Button variant="primary" className="w-full" href="/contact">Book Your Ride</Button>
            </div>
          </StaggerItem>

          {/* Full Send */}
          <StaggerItem>
            <div className="glass-card p-10 rounded-[2rem] flex flex-col h-full">
              <h3 className="font-headline text-[32px] font-bold mb-2 leading-[1.2]">The Full Send</h3>
              <p className="text-on-surface-variant mb-8">Full-day rentals and multi-stop journeys across the entire peninsula.</p>
              <div className="mb-8">
                <span className="font-headline text-5xl font-extrabold">Custom</span>
                <span className="font-body text-sm font-semibold text-on-surface-variant ml-1">/ daily rate</span>
              </div>
              <div className="vibe-bar mb-8 opacity-30" />
              <ul className="space-y-4 mb-12 flex-grow">
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary" /> 10+ hours availability</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary" /> Chatham to P-town coverage</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary" /> VIP logistics coordinator</li>
                <li className="flex items-center gap-3"><CheckCircle2 size={20} className="text-primary" /> Concierge beverage stocking</li>
              </ul>
              <Button variant="secondary" className="w-full" href="/contact">Get a Quote</Button>
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      <section className="py-[120px] px-5 md:px-6 max-w-[1280px] mx-auto">
        <FadeIn>
          <div className="mb-12">
            <h2 className="font-headline text-5xl font-bold mb-4 tracking-tight leading-tight">Elevate your arrival</h2>
            <p className="text-lg text-on-surface-variant leading-relaxed">Customize your experience with our premium add-ons.</p>
          </div>
        </FadeIn>
        <Stagger className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StaggerItem className="md:col-span-2">
            <div className="glass-card p-8 rounded-xl flex items-center gap-8">
              <div className="h-24 w-24 rounded-full bg-surface-container flex items-center justify-center shrink-0">
                <Timer size={40} className="text-primary" />
              </div>
              <div>
                <h4 className="font-headline text-lg font-bold mb-1">Extra Hours</h4>
                <p className="text-on-surface-variant mb-2 text-sm">Want the party to keep going? Add overtime hours seamlessly.</p>
                <span className="text-primary font-bold font-body text-sm">$200 / HR</span>
              </div>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="glass-card p-8 rounded-xl flex flex-col justify-between h-full">
              <Sparkles size={40} className="text-primary mb-4" />
              <div>
                <h4 className="font-headline text-lg font-bold mb-1">Red Carpet</h4>
                <span className="text-primary font-bold font-body text-sm">$150 FLAT</span>
              </div>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="glass-card p-8 rounded-xl flex flex-col justify-between h-full">
              <Map size={40} className="text-primary mb-4" />
              <div>
                <h4 className="font-headline text-lg font-bold mb-1">Custom Routes</h4>
                <span className="text-primary font-bold font-body text-sm">INCLUDED</span>
              </div>
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      <section className="px-5 md:px-6 max-w-[1280px] mx-auto">
        <FadeIn>
          <div className="bg-surface-container-low rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <h2 className="font-headline text-5xl font-bold mb-6 tracking-tight leading-tight">Questions about pricing?</h2>
              <p className="text-lg text-on-surface-variant mb-10 max-w-2xl mx-auto leading-relaxed">From cancellation policies to deposit requirements, we&apos;ve compiled everything you need to know to book with confidence.</p>
              <Link href="/faq" className="inline-flex items-center gap-4 text-primary-container font-headline text-lg font-bold group hover:gap-6 transition-all">
                See our FAQ <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
