import { Globe, ShieldCheck, Zap, Headset } from "lucide-react";

interface TrustItem {
  icon: React.ReactNode;
  label: string;
}

interface TrustSignalsProps {
  items?: TrustItem[];
}

const DEFAULT_ITEMS: TrustItem[] = [
  { icon: <Globe className="w-6 h-6" />, label: "Licensed in 50 States" },
  { icon: <ShieldCheck className="w-6 h-6" />, label: "A-Rated Carrier" },
  { icon: <Zap className="w-6 h-6" />, label: "Quotes in Minutes" },
  { icon: <Headset className="w-6 h-6" />, label: "Dedicated Support Team" },
];

export function TrustSignals({ items = DEFAULT_ITEMS }: TrustSignalsProps) {
  return (
    <section className="py-12 border-y border-border bg-card">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-primary">{item.icon}</span>
              <span className="text-sm md:text-base font-semibold text-foreground tracking-wide">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
