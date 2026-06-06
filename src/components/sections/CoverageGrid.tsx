"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface CoverageCard {
  title: string;
  description: string;
  href: string;
}

interface CoverageGridProps {
  h2: string;
  subtitle?: string;
  ctaText?: string;
  cards: CoverageCard[];
}

export function CoverageGrid({ h2, subtitle, ctaText, cards }: CoverageGridProps) {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            {h2}
          </h2>
          {subtitle && (
            <p className="text-base md:text-lg text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div
              key={i}
              className="bg-card border border-border p-8 rounded-xl relative overflow-hidden group hover:border-primary transition-all"
            >
              <div
                className="absolute top-0 left-0 w-0 group-hover:w-full transition-all duration-500 h-1"
                style={{
                  background: "linear-gradient(90deg, #EB027B 0%, #F76104 100%)",
                }}
              />
              <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3">
                {card.title}
              </h3>
              <p className="text-base text-muted-foreground mb-6 leading-relaxed">
                {card.description}
              </p>
              {ctaText && (
                <Link
                  href={card.href}
                  className="text-primary font-bold flex items-center gap-2 hover:text-accent"
                >
                  {ctaText}
                  <ArrowRight className="w-4 h-4 text-sm" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
