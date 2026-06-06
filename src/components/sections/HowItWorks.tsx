import { MapPin, ClipboardCheck, Send } from "lucide-react";

interface Step {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface HowItWorksProps {
  h2: string;
  steps?: Step[];
}

const DEFAULT_STEPS: Step[] = [
  {
    icon: <MapPin className="w-6 h-6 text-white" />,
    title: "Select Your State",
    description:
      "We operate nationwide with state-specific policies tailored to local regulations.",
  },
  {
    icon: <ClipboardCheck className="w-6 h-6 text-white" />,
    title: "Choose Your Coverage",
    description:
      "Select the plan that fits your gym, team, or personal coaching business model.",
  },
  {
    icon: <Send className="w-6 h-6 text-white" />,
    title: "Get Your Quote",
    description:
      "Instantly receive a competitive quote and bind coverage online in minutes.",
  },
];

export function HowItWorks({ h2, steps = DEFAULT_STEPS }: HowItWorksProps) {
  return (
    <section className="py-24 bg-background relative">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground text-center mb-16">
          {h2}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, i) => (
            <div key={i} className="text-center relative">
              <div className="text-8xl font-black text-foreground/5 absolute -top-12 left-1/2 -translate-x-1/2 select-none">
                {i + 1}
              </div>
              <div className="relative">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                  style={{
                    background: "linear-gradient(90deg, #EB027B 0%, #F76104 100%)",
                  }}
                >
                  {step.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
                  {step.title}
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
