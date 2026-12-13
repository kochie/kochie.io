
import { Bot, Cloud, Code } from "lucide-react";
import StarsBackground from "./StarsBackground";

type Service = {
  id: number;
  title: string;
  description: string;
  length: string;
  icon: React.ReactNode;
};

const services: Service[] = [
  {
    id: 1,
    title: "AI Build Sprint",
    description:
      "Get an AI agent, workflow or search over your own documents into production, with access controls and security done properly.",
    length: "Usually 2 to 4 weeks",
    icon: <Bot className="text-accent" size={36} />,
  },
  {
    id: 2,
    title: "AWS Architecture Review",
    description:
      "A senior review of your AWS setup covering security, cost and reliability, with a written report and the fixes made.",
    length: "Usually 1 to 2 weeks",
    icon: <Cloud className="text-accent" size={36} />,
  },
  {
    id: 3,
    title: "Web and App Builds",
    description:
      "Turn a spreadsheet or a manual process into a web app your team can use, from the first version through to handover.",
    length: "Scoped per project",
    icon: <Code className="text-accent" size={36} />,
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-space-dark relative">
      <StarsBackground numberOfStars={50} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-heading">What I can help with</h2>
        <p className="section-subheading">
          Fixed scope and a fixed price, agreed before any work starts
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-space-darker/60 backdrop-blur-sm p-6 rounded-lg border border-gray-800 card-hover flex flex-col"
            >
              <div className="mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">
                {service.title}
              </h3>
              <p className="text-gray-400 flex-1">{service.description}</p>
              <p className="text-sm text-blue-300 mt-4">{service.length}</p>
            </div>
          ))}
        </div>

        <div className="bg-space-purple/10 border border-purple-900 rounded-xl p-8 mt-16 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:mr-8">
              <h3 className="text-2xl font-bold text-white mb-2">
                Got a project in mind?
              </h3>
              <p className="text-gray-300">
                Tell me what you&apos;re trying to get done and I&apos;ll come
                back with a scope and a price.
              </p>
            </div>
            <a href="#contact" className="btn-primary whitespace-nowrap">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
