"use client";
import { useState } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ChevronDown, Phone } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/cn";

const faqs = [
  {
    question: "How far in advance should I book?",
    answer: "For summer weekends and popular holidays, we recommend booking at least 3-4 months in advance. For weeknight rentals or off-season trips, 4-6 weeks is usually sufficient. Last-minute bookings are occasionally available\u2014give us a call!",
  },
  {
    question: "Minimum rental time?",
    answer: "Our standard minimum rental is 4 hours for most occasions. Special events like weddings or prom night may have different minimums depending on the season and vehicle type.",
  },
  {
    question: "Can I bring my own drinks?",
    answer: "Absolutely! You are welcome to bring your own beverages and snacks. We provide ice, glassware, and bottled water. Please note that all passengers must be 21+ if alcohol is present.",
  },
  {
    question: "What group sizes do you accommodate?",
    answer: "Our fleet accommodates groups ranging from 12 to 45 passengers. Check our Fleet page to see specific capacities for each vehicle to find the perfect fit for your crew.",
  },
  {
    question: "Is a chauffeur provided?",
    answer: "Every rental includes a professional, licensed chauffeur dedicated to your group\u2019s safety and enjoyment. Our drivers are local experts who know the best routes across the Cape.",
  },
  {
    question: "What areas do you serve?",
    answer: "We serve the entire Cape Cod region, including Barnstable, Yarmouth, Dennis, Brewster, Harwich, Chatham, Orleans, Wellfleet, Truro, and Provincetown. We also offer pickups from Boston and Providence for an additional fee.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "Cancellations made more than 30 days before the event will receive a full refund minus the non-refundable deposit. Within 30 days, the full balance is due. We recommend reviewing your contract for full details.",
  },
  {
    question: "How do deposits and payments work?",
    answer: "A 25% non-refundable deposit is required at the time of booking to secure your date. The remaining balance is due 14 days prior to your service date. We accept all major credit cards.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="pt-32">
      <section className="px-5 md:px-6 max-w-[1280px] mx-auto mb-[120px]">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-8">
              <span className="text-primary font-body text-sm font-semibold uppercase tracking-[0.2em] mb-4 block">Information Hub</span>
              <h1 className="font-headline text-4xl md:text-[72px] font-extrabold tracking-tight leading-none mb-6">Good to know</h1>
              <p className="text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                Everything you need to plan your ultimate Cape Cod experience. From booking timelines to beverage policies, we&apos;ve got the details covered.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-end">
              <div className="w-full h-48 md:h-64 rounded-xl glass-card relative overflow-hidden group">
                <Image src="/images/faq/interior.jpg" alt="Party bus interior" fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <div className="w-full h-1 bg-surface-container-highest mb-20">
        <div className="h-full w-2/3 bg-gradient-to-r from-primary-container to-primary shadow-[0_0_15px_rgba(255,107,92,0.5)]" />
      </div>

      <section className="px-5 md:px-6 max-w-3xl mx-auto mb-[120px]">
        <div className="flex flex-col gap-4">
          {faqs.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.03}>
              <div className="glass-card rounded-xl border border-white/5 transition-all duration-300">
                <button
                  className="w-full flex justify-between items-center p-6 text-left"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className={cn(
                    "font-headline text-lg md:text-[32px] font-bold leading-[1.2] transition-colors",
                    openIndex === i ? "text-primary-container" : ""
                  )}>
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={24}
                    className={cn(
                      "transition-transform duration-300 shrink-0 ml-4",
                      openIndex === i ? "rotate-180 text-primary-container" : ""
                    )}
                  />
                </button>
                <div className={cn(
                  "overflow-hidden transition-all duration-300",
                  openIndex === i ? "max-h-[500px] pb-6" : "max-h-0"
                )}>
                  <p className="px-6 text-on-surface-variant leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-surface-container py-16 mb-[120px] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary-container rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-tertiary-container rounded-full blur-[120px]" />
        </div>
        <FadeIn>
          <div className="px-5 md:px-6 max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div className="text-center md:text-left">
              <h2 className="font-headline text-[32px] font-bold mb-2 leading-[1.2]">Still have a question?</h2>
              <p className="text-on-surface-variant text-lg">We&apos;re happy to help. Connect with our team today.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={siteConfig.phoneHref} className="flex items-center justify-center gap-2 px-8 py-4 rounded-full border-[1.5px] border-on-surface/20 hover:border-primary transition-all text-on-surface font-body text-sm font-semibold uppercase tracking-[0.05em]">
                <Phone size={20} /> Call Us
              </a>
              <Button variant="primary" size="lg" href="/contact">Book Your Ride</Button>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
