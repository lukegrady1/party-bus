import type { Metadata } from "next";
import Image from "next/image";
import { Volume2, Lightbulb, Armchair, Wine, Star, EyeOff, Usb, Thermometer, GlassWater, Moon, Speaker, Users, Phone } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Our Fleet" };

const fleet = [
  {
    name: "The Sandbar",
    capacity: "24 Passenger Party Bus",
    image: "/images/fleet/sandbar.jpg",
    alt: "The Sandbar Party Bus",
    features: [
      { icon: Volume2, label: "Premium Sound System" },
      { icon: Lightbulb, label: "Custom LED Lighting" },
      { icon: Armchair, label: "Wraparound Leather Seating" },
      { icon: Wine, label: "Dedicated Bar Area" },
    ],
  },
  {
    name: "The Dunes",
    capacity: "18 Passenger Limo Bus",
    image: "/images/fleet/dunes.jpg",
    alt: "The Dunes Limo Bus",
    features: [
      { icon: Star, label: "High-End Interior Finish" },
      { icon: EyeOff, label: "Professional Privacy Tinting" },
      { icon: Usb, label: "Integrated USB Charging Ports" },
      { icon: Thermometer, label: "Climate Control Systems" },
    ],
    reverse: true,
  },
  {
    name: "The Atlantic",
    capacity: "30 Passenger Event Bus",
    image: "/images/fleet/atlantic.jpg",
    alt: "The Atlantic Event Bus",
    features: [
      { icon: GlassWater, label: "Dual Bar Areas" },
      { icon: Moon, label: "Open Dance Floor Space" },
      { icon: Speaker, label: "High-Fidelity Audio" },
      { icon: Users, label: "Max Group Capacity" },
    ],
  },
];

const comparison = [
  { name: "The Sandbar", capacity: "24 Passengers", vibe: "Party/Lively", feature: "LED Wraparound Seating" },
  { name: "The Dunes", capacity: "18 Passengers", vibe: "Luxury/Intimate", feature: "Privacy Tint & USB Ports" },
  { name: "The Atlantic", capacity: "30 Passengers", vibe: "Grand Event/Nightclub", feature: "Dance Floor & Dual Bars" },
];

export default function FleetPage() {
  return (
    <div className="pt-[100px]">
      <section className="px-5 md:px-6 max-w-[1280px] mx-auto pt-16 pb-24 text-center">
        <FadeIn>
          <h1 className="font-headline text-4xl md:text-[72px] font-extrabold tracking-tight leading-none mb-6">Our Fleet</h1>
          <p className="font-body text-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Step into a world of clean, modern, fully-equipped buses designed to transform your journey into an unforgettable celebration on wheels.
          </p>
          <div className="mt-12 vibe-bar max-w-xs mx-auto rounded-full overflow-hidden" />
        </FadeIn>
      </section>

      <section className="px-5 md:px-6 max-w-[1280px] mx-auto space-y-[120px] pb-[120px]">
        {fleet.map((vehicle, i) => (
          <FadeIn key={vehicle.name}>
            <div className={`flex flex-col ${vehicle.reverse ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-12 group`}>
              <div className="w-full md:w-3/5 overflow-hidden rounded-xl bg-surface-container-low aspect-video relative">
                <Image src={vehicle.image} alt={vehicle.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 60vw" />
              </div>
              <div className="w-full md:w-2/5 space-y-6">
                <span className="font-body text-sm font-semibold text-primary tracking-widest uppercase">{vehicle.capacity}</span>
                <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight leading-tight">{vehicle.name}</h2>
                <ul className="space-y-3 text-on-surface-variant">
                  {vehicle.features.map((f) => (
                    <li key={f.label} className="flex items-center gap-3">
                      <f.icon size={20} className="text-primary" />
                      {f.label}
                    </li>
                  ))}
                </ul>
                <Button variant="primary" href="/contact">Book this bus</Button>
              </div>
            </div>
          </FadeIn>
        ))}
      </section>

      <section className="bg-surface-container-low py-24">
        <div className="px-5 md:px-6 max-w-[1280px] mx-auto">
          <FadeIn>
            <h3 className="font-headline text-[32px] font-bold text-center mb-16 leading-[1.2]">Compare Our Fleet</h3>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="overflow-x-auto glass-card rounded-2xl p-2">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-6 font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em] uppercase">Vehicle Name</th>
                    <th className="p-6 font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em] uppercase">Capacity</th>
                    <th className="p-6 font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em] uppercase">Vibe</th>
                    <th className="p-6 font-body text-sm font-semibold text-on-surface-variant tracking-[0.05em] uppercase">Key Feature</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.name} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="p-6 font-bold text-primary">{row.name}</td>
                      <td className="p-6">{row.capacity}</td>
                      <td className="p-6">{row.vibe}</td>
                      <td className="p-6">{row.feature}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="px-5 md:px-6 max-w-[1280px] mx-auto py-24">
        <FadeIn>
          <div className="glass-card rounded-[32px] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
            <div className="space-y-4 max-w-2xl relative z-10 text-center md:text-left">
              <h3 className="font-headline text-[32px] font-bold leading-[1.2]">Not sure which bus fits your group?</h3>
              <p className="text-lg text-on-surface-variant leading-relaxed">Tell us your headcount and we&apos;ll match you with the perfect vehicle for your Cape Cod adventure.</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 relative z-10">
              <Button variant="primary" size="lg" href="/contact">Book Your Ride</Button>
              <a href={siteConfig.phoneHref} className="border-2 border-on-surface/20 text-on-surface px-10 py-4 rounded-full font-body text-sm font-semibold tracking-[0.05em] uppercase hover:border-primary hover:text-primary transition-all flex items-center gap-2">
                <Phone size={20} /> {siteConfig.phone}
              </a>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
