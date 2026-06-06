import { CheckCircle } from "lucide-react";

interface CheckItem {
  text: string;
}

interface WhyUsProps {
  h2: string;
  description: string;
  checks: CheckItem[];
  imageSrc?: string;
  imageAlt?: string;
}

export function WhyUs({
  h2,
  description,
  checks,
  imageSrc = "/images/hero-stunt.png",
  imageAlt = "Cheerleading stunt action",
}: WhyUsProps) {
  return (
    <section className="py-24 bg-card">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
            {h2}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            {description}
          </p>
          <div className="space-y-4">
            {checks.map((check, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-brand-orange shrink-0" />
                <span className="text-base text-foreground">{check.text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 relative group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt={imageAlt}
            className="rounded-2xl shadow-2xl relative z-10 w-full"
            src={imageSrc}
            style={{ filter: "brightness(0.8)" }}
          />
        </div>
      </div>
    </section>
  );
}
