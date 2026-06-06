"use client";
import { ChevronDown } from "lucide-react";

interface StateSelectorProps {
  h2: string;
  placeholder?: string;
}

const US_STATES = [
  "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut",
  "Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa",
  "Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan",
  "Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire",
  "New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio",
  "Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota",
  "Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
  "Wisconsin","Wyoming",
];

export function StateSelector({
  h2,
  placeholder = "Find cheerleading insurance in your state",
}: StateSelectorProps) {
  return (
    <section className="bg-card py-16" id="states">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary mb-8">
          {h2}
        </h2>
        <div className="relative max-w-md mx-auto">
          <select
            className="w-full bg-background/50 border-b-2 border-border text-foreground px-6 py-4 rounded-t-lg appearance-none focus:border-primary focus:ring-0 transition-all cursor-pointer"
            defaultValue=""
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {US_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-orange pointer-events-none w-5 h-5" />
        </div>
      </div>
    </section>
  );
}
