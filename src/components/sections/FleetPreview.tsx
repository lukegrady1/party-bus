import Image from "next/image";
import Link from "next/link";
import { Users, Speaker, Lightbulb, Wine } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";

export function FleetPreview() {
  return (
    <section className="py-[120px] bg-surface-container-low overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <FadeIn direction="left" className="relative order-2 md:order-1">
          <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
            <Image
              src="/images/home/cape-cruiser.jpg"
              alt="The Cape Cruiser Featured Vehicle"
              width={640}
              height={400}
              className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute bottom-6 left-6 flex gap-2">
              <span className="bg-surface/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold border border-white/10">34 PASSENGERS</span>
              <span className="bg-surface/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold border border-white/10">PREMIUM AUDIO</span>
            </div>
          </div>
        </FadeIn>
        <FadeIn direction="right" className="space-y-8 order-1 md:order-2">
          <div>
            <span className="text-primary font-body text-sm font-semibold tracking-widest uppercase">Featured Vehicle</span>
            <h2 className="font-headline text-5xl font-bold mt-2 tracking-tight leading-tight">The Cape Cruiser</h2>
            <p className="text-lg text-on-surface-variant mt-4 leading-relaxed">Our flagship mobile lounge, designed for maximum comfort and maximum energy.</p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <li className="flex items-start gap-3">
              <Users className="text-primary mt-0.5" size={20} />
              <div>
                <p className="font-bold">34 Passengers</p>
                <p className="text-sm text-on-surface-variant">Spacious wrap-around leather</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Speaker className="text-primary mt-0.5" size={20} />
              <div>
                <p className="font-bold">10,000W Sound</p>
                <p className="text-sm text-on-surface-variant">Bluetooth &amp; Surround Sync</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Lightbulb className="text-primary mt-0.5" size={20} />
              <div>
                <p className="font-bold">Reactive LEDs</p>
                <p className="text-sm text-on-surface-variant">Custom color schemes</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Wine className="text-primary mt-0.5" size={20} />
              <div>
                <p className="font-bold">Full Wet Bar</p>
                <p className="text-sm text-on-surface-variant">Integrated ice chests</p>
              </div>
            </li>
          </ul>
          <div className="pt-6">
            <Button variant="white" size="lg" href="/fleet">
              See the Full Fleet
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
