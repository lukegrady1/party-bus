import { Star } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const testimonials = [
  {
    quote: "Absolute best way to see the breweries! The bus was spotless and the lighting made the vibe perfect from the second we stepped on.",
    name: "Sarah M.",
    event: "Brewery Tour, Chatham",
  },
  {
    quote: "Our wedding party loved the transit between the church and reception. It was a pre-party that nobody wanted to end!",
    name: "David K.",
    event: "Wedding, Provincetown",
  },
  {
    quote: "Cape Cod Party Bus made my 40th birthday legendary. Highly recommend for anyone looking for premium service.",
    name: "Jessica R.",
    event: "Birthday, Hyannis",
  },
];

function Stars() {
  return (
    <div className="flex text-primary mb-6">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={20} fill="currentColor" />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="py-[120px] bg-surface-container-lowest">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6">
        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <div className="glass-card p-10 rounded-2xl flex flex-col justify-between h-full hover:-translate-y-1 transition-transform duration-300">
                <div>
                  <Stars />
                  <p className="italic text-lg mb-8 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div>
                  <p className="font-bold">{t.name}</p>
                  <p className="text-sm text-on-surface-variant">{t.event}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
