import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Gallery" };

const images = [
  { src: "/images/gallery/neon-lounge.jpg", label: "Signature Neon Lounge", alt: "Party bus interior with neon lighting" },
  { src: "/images/gallery/celebrating.jpg", label: "Unforgettable Moments", alt: "Friends celebrating in luxury vehicle" },
  { src: "/images/gallery/sunset.jpg", label: "Hyannis Port Dusk", alt: "Cape Cod harbor sunset" },
  { src: "/images/gallery/bar-detail.jpg", label: "Premium Amenities", alt: "Luxury bus wet bar detail" },
  { src: "/images/gallery/ptown.jpg", label: "P-Town Excursions", alt: "Party bus at Provincetown coastal lookout" },
  { src: "/images/gallery/laser-show.jpg", label: "Club on Wheels", alt: "Party bus laser light show interior" },
];

export default function GalleryPage() {
  return (
    <div className="pt-32">
      <header className="px-5 md:px-6 max-w-[1280px] mx-auto mb-16">
        <FadeIn>
          <div className="max-w-3xl">
            <div className="vibe-bar w-24 mb-6" />
            <h1 className="font-headline text-[72px] font-extrabold tracking-tight leading-none mb-4">Inside the night</h1>
            <p className="text-lg text-on-surface-variant leading-relaxed">Step behind the tinted glass and witness the luxury of Cape Cod&apos;s most exclusive mobile lounges.</p>
          </div>
        </FadeIn>
      </header>

      <section className="px-5 md:px-6 max-w-[1280px] mx-auto mb-[120px]">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {images.map((img, i) => (
            <FadeIn key={img.src} delay={i * 0.05}>
              <div className="break-inside-avoid mb-6 group relative overflow-hidden rounded-xl">
                <Image src={img.src} alt={img.alt} width={600} height={400} className="w-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-110" sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dim/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <span className="font-body text-sm font-semibold text-primary tracking-[0.05em]">{img.label}</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 bg-surface-container-high/50 backdrop-blur-md -z-10" />
        <FadeIn>
          <div className="max-w-[1280px] mx-auto px-5 md:px-6 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div>
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-2 tracking-tight leading-tight">Your night could be next.</h2>
              <p className="text-lg text-on-surface-variant">Dates for the summer season are filling up fast.</p>
            </div>
            <Button variant="primary" size="lg" href="/contact">Book Your Ride</Button>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
