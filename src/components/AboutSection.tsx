import { CheckCircle2 } from "lucide-react";
import StarsBackground from "./StarsBackground";

const background = [
  "Four years as a cloud architect in AWS Professional Services",
  "Founding engineer at an AI data security startup, from the first demo to enterprise customers",
  "Fine-tuned and shipped LLMs and AI agents in production",
  "Led ISO and SOC 2 audits as the company's security lead",
  "Speaker at NDC Sydney 2026",
];

const steps = [
  {
    title: "A short call",
    description: "15 minutes to understand what you need and whether I'm the right fit.",
  },
  {
    title: "A fixed-scope proposal",
    description: "What I'll deliver, how long it takes and the price, in writing.",
  },
  {
    title: "Statement of work",
    description: "We agree the scope and the terms before any work starts.",
  },
  {
    title: "Delivery and handover",
    description: "Regular updates while I work, then documentation your team can run with.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-space-darker relative">
      <StarsBackground numberOfStars={50} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="section-heading">Who you&apos;ll work with</h2>
            <p className="section-subheading">
              I&apos;m Robert Koch, a software and cloud engineer based in
              Melbourne. You work with me directly, from the first call to
              handover.
            </p>
            <ul className="space-y-4 mt-8">
              {background.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="text-accent flex-shrink-0 mt-1"
                    size={20}
                  />
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="section-heading">How it works</h2>
            <ol className="space-y-6 mt-8">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="bg-space-dark/60 border border-gray-800 rounded-lg p-6 flex gap-4"
                >
                  <span className="text-accent text-2xl font-bold">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-1">
                      {step.title}
                    </h3>
                    <p className="text-gray-400">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
