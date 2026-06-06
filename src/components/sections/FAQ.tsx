"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";

interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  faqs?: FAQItem[];
}

const defaultFAQs: FAQItem[] = [
  {
    question: "How much does cheerleading insurance cost?",
    answer: "Cheerleading insurance costs vary based on your program type, number of participants, and coverage limits. Gym policies typically range from $1,500 to $5,000 annually, while individual coach coverage starts around $200 per year. Competition event insurance depends on attendance and venue requirements. Contact us for a free customized quote.",
  },
  {
    question: "Do I need insurance for my cheer gym?",
    answer: "Yes. Most states require cheer gyms to carry general liability insurance, and venues or competition organizers typically require proof of coverage with minimum $1 million per occurrence limits. USASF and USA Cheer also have specific insurance requirements for member programs.",
  },
  {
    question: "What does cheerleading liability insurance cover?",
    answer: "General liability insurance covers bodily injury and property damage claims arising from your cheerleading activities, including stunting, tumbling, and competitions. This includes participant injuries, spectator claims, and damage to rented facilities. We also offer participant accident medical, professional liability for coaches, and abuse/molestation coverage.",
  },
];

function FAQAccordion({ item, isOpen, onToggle }: { item: FAQItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border border-border rounded-xl overflow-hidden bg-background hover:border-primary/30 transition-colors">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
      >
        <span className="font-semibold text-lg">{item.question}</span>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 pb-5 text-muted-foreground leading-relaxed">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ({
  eyebrow = "Common Questions",
  title = "REPLACE: Frequently Asked Questions",
  subtitle = "REPLACE: Subtitle describing what questions are answered here.",
  faqs = defaultFAQs,
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 bg-card/30">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <FadeIn className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            {eyebrow}
          </p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold">
            {title}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {subtitle}
          </p>
        </FadeIn>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <FAQAccordion
                item={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
