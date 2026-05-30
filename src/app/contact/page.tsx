import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Book Your Ride" };

export default function ContactPage() {
  return (
    <div className="pt-[100px]">
      <section className="px-5 md:px-6 max-w-[1280px] mx-auto py-12 md:py-16">
        <FadeIn>
          <h1 className="font-headline text-4xl md:text-[72px] font-extrabold tracking-tight leading-none mb-4">Book your ride</h1>
          <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">Tell us about your night and we&apos;ll get back to you fast.</p>
          <div className="mt-8 h-1 w-24 bg-gradient-to-r from-primary-container to-transparent rounded-full" />
        </FadeIn>
      </section>

      <section className="px-5 md:px-6 max-w-[1280px] mx-auto pb-[120px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <FadeIn className="lg:col-span-8 bg-surface-container rounded-xl p-8 border border-white/5">
            <ContactForm />
            <div className="mt-12 w-full h-[300px] rounded-xl overflow-hidden border border-white/5 relative">
              <div className="absolute inset-0 bg-surface-dim/40 backdrop-blur-sm flex items-end p-6 z-10 pointer-events-none">
                <div className="bg-surface/90 p-4 rounded-lg border border-white/5">
                  <p className="font-body text-sm font-semibold text-primary tracking-[0.05em]">{siteConfig.serviceArea}</p>
                </div>
              </div>
              <Image src="/images/contact/map.jpg" alt="Cape Cod service area" fill className="object-cover grayscale opacity-50 contrast-125" sizes="(max-width: 1024px) 100vw, 66vw" />
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-surface-container-high rounded-xl p-8 border border-white/5">
              <h3 className="font-headline text-[32px] font-bold mb-6 leading-[1.2]">Contact Us</h3>
              <div className="flex flex-col gap-6">
                <a href={siteConfig.phoneHref} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-surface-bright flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em]">Call or Text</p>
                    <p className="text-lg">{siteConfig.phone}</p>
                  </div>
                </a>
                <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-full bg-surface-bright flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em]">Email</p>
                    <p className="text-lg">{siteConfig.email}</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-surface-container-low rounded-xl p-8 border border-white/5">
              <h4 className="font-body text-sm font-semibold text-primary mb-4 tracking-[0.05em] uppercase">Service Hours</h4>
              <p className="mb-8">{siteConfig.hours.weekday}<br />{siteConfig.hours.saturday}</p>
              <h4 className="font-body text-sm font-semibold text-primary mb-4 tracking-[0.05em] uppercase">Service Area</h4>
              <div className="flex flex-wrap gap-2">
                {["Hyannis", "Chatham", "Provincetown", "Falmouth", "Sandwich"].map((town) => (
                  <span key={town} className="px-3 py-1 rounded-full border border-outline/20 text-sm text-on-surface-variant">{town}</span>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
