"use client";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface StitchHeroProps {
  h1: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  secondaryCTA?: string;
  secondaryHref?: string;
  heroImage?: string;
  showGradient?: boolean;
}

export function StitchHero({
  h1,
  subtitle,
  ctaText,
  ctaHref = "/contact",
  secondaryCTA,
  secondaryHref = "#states",
  heroImage = "/images/hero.jpg",
  showGradient = true,
}: StitchHeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Cheerleading team performance"
          className="w-full h-full object-cover"
          src={heroImage}
        />
        {showGradient && (
          <div
            className="absolute inset-0 opacity-90"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(150, 53, 154, 0.6) 50%, rgba(238, 15, 136, 0.8) 100%)",
            }}
          />
        )}
      </div>
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 md:px-8 py-24">
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-extrabold text-white mb-6 leading-tight">
            {h1}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Link
              href={ctaHref}
              className="w-full sm:w-auto bg-accent text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-accent/90 transition-all duration-300 transform hover:scale-105 shadow-xl shadow-accent/40"
            >
              {ctaText}
            </Link>
            {secondaryCTA && (
              <Link
                href={secondaryHref}
                className="text-white font-bold flex items-center gap-2 hover:text-brand-light-pink transition-colors group"
              >
                {secondaryCTA}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </div>
      {/* Energy Decorator Line */}
      <div
        className="absolute bottom-0 left-0 w-full h-1"
        style={{
          background: "linear-gradient(90deg, #EB027B 0%, #F76104 100%)",
        }}
      />
    </section>
  );
}
