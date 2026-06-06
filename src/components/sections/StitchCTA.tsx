import Link from "next/link";

interface StitchCTAProps {
  h2: string;
  description: string;
  ctaText: string;
  ctaHref?: string;
}

export function StitchCTA({
  h2,
  description,
  ctaText,
  ctaHref = "/contact",
}: StitchCTAProps) {
  return (
    <section className="py-20 px-4 md:px-8 max-w-[1280px] mx-auto">
      <div
        className="relative rounded-[2rem] overflow-hidden p-12 md:p-20 text-center"
        style={{
          background: "linear-gradient(90deg, #EB027B 0%, #F76104 100%)",
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6 leading-tight">
            {h2}
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed">
            {description}
          </p>
          <Link
            href={ctaHref}
            className="inline-block bg-white text-accent px-10 py-5 rounded-full font-black text-xl hover:bg-foreground hover:text-white transition-all transform hover:scale-105 shadow-2xl"
          >
            {ctaText}
          </Link>
        </div>
      </div>
    </section>
  );
}
