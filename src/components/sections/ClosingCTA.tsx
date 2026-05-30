import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";

export function ClosingCTA() {
  return (
    <section className="py-[120px] relative overflow-hidden">
      <div className="absolute inset-0 bg-primary-container/10" />
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 relative z-10 text-center space-y-8">
        <FadeIn>
          <h2 className="font-headline text-4xl md:text-[72px] font-extrabold tracking-tight leading-none">Ready to ride?</h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap justify-center gap-6">
            <Button variant="primary" size="lg" href="/contact">
              Book Your Ride
            </Button>
            <a
              href={siteConfig.phoneHref}
              className="flex items-center gap-3 font-headline text-[32px] font-bold hover:text-primary transition-colors leading-[1.2]"
            >
              <Phone size={28} />
              {siteConfig.phone}
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
