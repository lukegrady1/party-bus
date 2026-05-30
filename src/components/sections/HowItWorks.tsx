import { CalendarDays, Bus, Ticket } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function HowItWorks() {
  const steps = [
    { icon: CalendarDays, title: "1. Pick your date", description: "Choose your date and headcount. We handle groups from 10 to 40+." },
    { icon: Bus, title: "2. Choose your bus", description: "Select the perfect vehicle from our diverse, high-end fleet." },
    { icon: Ticket, title: "3. Book & Roll", description: "Secure your booking online and we'll pick you up at your door." },
  ];

  return (
    <section className="py-[120px] max-w-[1280px] mx-auto px-5 md:px-6">
      <FadeIn>
        <div className="text-center mb-16">
          <h2 className="font-headline text-5xl font-bold tracking-tight leading-tight">Simple steps to your best night</h2>
        </div>
      </FadeIn>
      <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {steps.map((step) => (
          <StaggerItem key={step.title} className="text-center space-y-4">
            <div className="w-20 h-20 bg-surface-container-high rounded-3xl flex items-center justify-center mx-auto border border-white/5 coral-glow">
              <step.icon size={36} className="text-primary" />
            </div>
            <h3 className="font-headline text-[32px] font-bold leading-[1.2]">{step.title}</h3>
            <p className="text-on-surface-variant">{step.description}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
