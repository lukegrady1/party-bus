import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";

export function OccasionsPreview() {
  return (
    <section className="py-[120px] px-5 md:px-6 max-w-[1280px] mx-auto">
      <FadeIn>
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="text-primary font-body text-sm font-semibold tracking-widest uppercase">Your Night, Your Way</span>
            <h2 className="font-headline text-5xl font-bold mt-2 tracking-tight leading-tight">Built for every kind of night</h2>
          </div>
          <Link href="/occasions" className="group flex items-center gap-2 text-primary font-bold font-body text-sm tracking-[0.05em] uppercase">
            Explore All Occasions <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </FadeIn>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <FadeIn className="md:col-span-8 group relative overflow-hidden rounded-xl aspect-[16/9] md:aspect-auto h-[400px]">
          <Image src="/images/home/weddings.jpg" alt="Wedding Party Transport" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 66vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent p-8 flex flex-col justify-end">
            <h3 className="font-headline text-[32px] font-bold mb-2 leading-[1.2]">Weddings</h3>
            <p className="text-on-surface-variant max-w-sm mb-4">Elegant transportation for your entire bridal party.</p>
            <Link href="/occasions" className="text-primary font-bold font-body text-sm tracking-[0.05em] uppercase">Learn More</Link>
          </div>
        </FadeIn>
        <FadeIn delay={0.1} className="md:col-span-4 group relative overflow-hidden rounded-xl h-[400px]">
          <Image src="/images/home/bachelorette.jpg" alt="Bachelorette Party" fill className="object-cover transition-transform duration-700 group-hover:scale-105 brightness-75" sizes="(max-width: 768px) 100vw, 33vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent p-8 flex flex-col justify-end">
            <h3 className="font-headline text-[32px] font-bold mb-2 leading-[1.2]">Bachelorette &amp; Bachelor</h3>
            <Link href="/occasions" className="text-primary font-bold font-body text-sm tracking-[0.05em] uppercase">Learn More</Link>
          </div>
        </FadeIn>
        <FadeIn delay={0.15} className="md:col-span-4 group relative overflow-hidden rounded-xl h-[400px]">
          <Image src="/images/home/brewery.jpg" alt="Brewery and Wine Tours" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent p-8 flex flex-col justify-end">
            <h3 className="font-headline text-[32px] font-bold mb-2 leading-[1.2]">Brewery &amp; Wine Tours</h3>
            <Link href="/occasions" className="text-primary font-bold font-body text-sm tracking-[0.05em] uppercase">Learn More</Link>
          </div>
        </FadeIn>
        <FadeIn delay={0.2} className="md:col-span-8 group relative overflow-hidden rounded-xl h-[400px]">
          <Image src="/images/home/birthdays.jpg" alt="Birthdays and Events" fill className="object-cover transition-transform duration-700 group-hover:scale-105 brightness-75" sizes="(max-width: 768px) 100vw, 66vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent p-8 flex flex-col justify-end">
            <h3 className="font-headline text-[32px] font-bold mb-2 leading-[1.2]">Proms, Formals &amp; Corporate</h3>
            <p className="text-on-surface-variant max-w-sm mb-4">From executive retreats to high school milestones.</p>
            <Link href="/occasions" className="text-primary font-bold font-body text-sm tracking-[0.05em] uppercase">Learn More</Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
