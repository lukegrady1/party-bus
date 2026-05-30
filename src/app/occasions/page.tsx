import type { Metadata } from "next";
import Image from "next/image";
import { Heart, PartyPopper, GlassWater, Cake, GraduationCap, Users, CheckCircle2 } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export const metadata: Metadata = { title: "Occasions" };

export default function OccasionsPage() {
  return (
    <div className="pt-32">
      <section className="px-5 md:px-6 max-w-[1280px] mx-auto mb-[120px]">
        <FadeIn>
          <div className="vibe-bar h-1 w-24 mb-8" />
          <h1 className="font-headline text-[72px] font-extrabold tracking-tight leading-none mb-6 max-w-3xl">What are we celebrating?</h1>
          <p className="font-body text-lg text-on-surface-variant max-w-2xl leading-relaxed">
            Every milestone on Cape Cod deserves a spectacular arrival. From the golden sands of Chatham to the vibrant streets of Provincetown, we turn transit into the highlight of your event.
          </p>
        </FadeIn>
      </section>

      <section className="px-5 md:px-6 max-w-[1280px] mx-auto space-y-24 pb-[120px]">
        {/* Weddings */}
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 group">
              <div className="relative overflow-hidden rounded-xl aspect-video">
                <Image src="/images/occasions/weddings.jpg" alt="Wedding Party Transport" fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 58vw" />
              </div>
            </div>
            <div className="md:col-span-5 flex flex-col justify-center">
              <span className="text-primary font-body text-sm font-semibold mb-4 flex items-center gap-2 tracking-[0.05em] uppercase">
                <Heart size={18} /> Weddings
              </span>
              <h2 className="font-headline text-5xl font-bold mb-6 tracking-tight leading-tight">Elegant Union, Seamless Logistics</h2>
              <p className="text-on-surface-variant mb-8 leading-relaxed">
                Your wedding day should be about the moment, not the parking. We handle the heavy lifting of guest transport with white-glove precision.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-primary mt-0.5" /><span>Guest shuttles between hotels and venues</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-primary mt-0.5" /><span>Grand wedding party send-offs</span></li>
              </ul>
              <Button variant="primary" href="/contact">Book Your Ride</Button>
            </div>
          </div>
        </FadeIn>

        {/* Bachelorette */}
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-5 order-2 md:order-1 flex flex-col justify-center">
              <span className="text-primary font-body text-sm font-semibold mb-4 flex items-center gap-2 tracking-[0.05em] uppercase">
                <PartyPopper size={18} /> Night Out
              </span>
              <h2 className="font-headline text-5xl font-bold mb-6 tracking-tight leading-tight">Bachelorette &amp; Bachelor Parties</h2>
              <p className="text-on-surface-variant mb-8 leading-relaxed">
                The ultimate last hurrah. Our buses feature premium sound systems and neon lighting to keep the energy high from the first pickup to the final drop-off.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-primary mt-0.5" /><span>Door-to-door VIP service for the entire crew</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-primary mt-0.5" /><span>No designated drivers needed, total freedom</span></li>
              </ul>
              <Button variant="primary" href="/contact">Book Your Ride</Button>
            </div>
            <div className="md:col-span-7 order-1 md:order-2 group">
              <div className="relative overflow-hidden rounded-xl aspect-video">
                <Image src="/images/occasions/bachelorette.jpg" alt="Bachelorette Party" fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 58vw" />
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Brewery */}
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 group">
              <div className="relative overflow-hidden rounded-xl aspect-video">
                <Image src="/images/occasions/brewery.jpg" alt="Brewery and Wine Tours" fill className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 58vw" />
              </div>
            </div>
            <div className="md:col-span-5 flex flex-col justify-center">
              <span className="text-primary font-body text-sm font-semibold mb-4 flex items-center gap-2 tracking-[0.05em] uppercase">
                <GlassWater size={18} /> Tours
              </span>
              <h2 className="font-headline text-5xl font-bold mb-6 tracking-tight leading-tight">Brewery &amp; Wine Tours</h2>
              <p className="text-on-surface-variant mb-8 leading-relaxed">
                Taste the best of the Cape without worrying about the route. We curate custom tours to the region&apos;s most iconic craft destinations.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-primary mt-0.5" /><span>Custom stops at Cape Cod Beer and local vineyards</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 size={20} className="text-primary mt-0.5" /><span>Ample storage for your favorite bottle finds</span></li>
              </ul>
              <Button variant="primary" href="/contact">Book Your Ride</Button>
            </div>
          </div>
        </FadeIn>

        {/* Bento Minor Categories */}
        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StaggerItem>
            <div className="glass-card p-8 rounded-xl flex flex-col h-full">
              <Cake size={36} className="text-primary mb-6" />
              <h3 className="font-headline text-[32px] font-bold mb-4 leading-[1.2]">Birthdays &amp; Anniversaries</h3>
              <p className="text-on-surface-variant mb-8 grow leading-relaxed">A private sanctuary for your most intimate celebrations. Celebrate another year in absolute luxury.</p>
              <Button variant="ghost" href="/contact">Book Now</Button>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="glass-card p-8 rounded-xl flex flex-col h-full">
              <GraduationCap size={36} className="text-primary mb-6" />
              <h3 className="font-headline text-[32px] font-bold mb-4 leading-[1.2]">Proms &amp; Formals</h3>
              <p className="text-on-surface-variant mb-8 grow leading-relaxed">Safe, supervised, and stylish. Parents get peace of mind while students get the ultimate arrival experience.</p>
              <Button variant="ghost" href="/contact">Book Now</Button>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="glass-card p-8 rounded-xl flex flex-col h-full">
              <Users size={36} className="text-primary mb-6" />
              <h3 className="font-headline text-[32px] font-bold mb-4 leading-[1.2]">Corporate &amp; Group Events</h3>
              <p className="text-on-surface-variant mb-8 grow leading-relaxed">Impress your clients or reward your team with professional, punctual, and impressive group transit.</p>
              <Button variant="ghost" href="/contact">Book Now</Button>
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      <section className="bg-surface-container-low py-24 px-5 md:px-6">
        <FadeIn>
          <div className="max-w-[1280px] mx-auto text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-8 tracking-tight leading-tight">Ready to start the party?</h2>
            <p className="text-lg text-on-surface-variant mb-12 max-w-2xl mx-auto leading-relaxed">
              Dates for summer and wedding season fill up quickly. Secure your vehicle today and let us handle the logistics.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <Button variant="primary" size="lg" href="/contact">Book Your Ride Now</Button>
              <Button variant="secondary" size="lg" href="/gallery">View Fleet Gallery</Button>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
