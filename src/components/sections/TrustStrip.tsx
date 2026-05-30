import { siteConfig } from "@/lib/site-config";

export function TrustStrip() {
  return (
    <section className="bg-surface-container-lowest py-8 border-y border-white/5">
      <div className="max-w-[1280px] mx-auto px-5 md:px-6 flex flex-wrap justify-between items-center gap-8 md:gap-0">
        <div className="flex flex-col">
          <span className="font-headline text-[32px] font-bold text-primary leading-[1.2]">{siteConfig.stats.years}</span>
          <span className="font-body text-sm font-semibold tracking-[0.05em] text-on-surface-variant uppercase">Years in Business</span>
        </div>
        <div className="flex flex-col">
          <span className="font-headline text-[32px] font-bold text-primary leading-[1.2]">{siteConfig.stats.projects}</span>
          <span className="font-body text-sm font-semibold tracking-[0.05em] text-on-surface-variant uppercase">Riders Served</span>
        </div>
        <div className="flex flex-col">
          <span className="font-headline text-[32px] font-bold text-primary leading-[1.2]">{siteConfig.stats.rating}</span>
          <span className="font-body text-sm font-semibold tracking-[0.05em] text-on-surface-variant uppercase">5-Star Reviews</span>
        </div>
        <div className="flex flex-col">
          <span className="font-headline text-[32px] font-bold text-tertiary leading-[1.2]">{siteConfig.stats.satisfaction}</span>
          <span className="font-body text-sm font-semibold tracking-[0.05em] text-on-surface-variant uppercase">Always Available</span>
        </div>
      </div>
    </section>
  );
}
