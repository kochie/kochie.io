"use client"

import {
  Mail,
  MapPin,
  Twitter,
  Linkedin,
  Github,
} from "lucide-react";
import Logo from "@/assets/images/KochieEngineeringLogo.svg";
import Image from "next/image";
import Link from "next/link";
import { trackEvent } from "fathom-client";

// Set NEXT_PUBLIC_ABN in the hosting environment to show it in the footer
const ABN = process.env.NEXT_PUBLIC_ABN;

const services = [
  "AI Build Sprints",
  "AWS Architecture Reviews",
  "Web and App Builds",
];

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "https://blog.kochie.io" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer className="bg-space-darkest py-12 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <Image
                src={Logo}
                alt="Kochie Engineering logo"
                className="h-10"
                height={40}
              />
            </div>
            <p className="text-gray-400 mb-4">
              AI and cloud engineering by Robert Koch. Fixed-scope projects for
              teams that need it built properly.
            </p>
            <div className="flex space-x-4">
              <Link
                href="https://twitter.com/kochie"
                onClick={() => trackEvent("twitter")}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Twitter size={20} />
              </Link>
              <Link
                href="https://www.linkedin.com/company/kochie"
                onClick={() => trackEvent("linkedin")}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </Link>
              <Link
                href="https://github.com/kochie"
                onClick={() => trackEvent("github")}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin
                  size={20}
                  className="text-accent mr-2 mt-1 flex-shrink-0"
                />
                <span className="text-gray-400">Melbourne, Australia</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="text-accent mr-2 flex-shrink-0" />
                <span className="text-gray-400">
                  <Link
                    href="mailto:hello@kochie.io"
                    onClick={() => trackEvent("Email Hello")}
                    className="hover:underline"
                  >
                    hello@kochie.io
                  </Link>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Kochie Engineering. All rights
            reserved.
          </p>
          {ABN && <p className="mt-2 text-sm">ABN {ABN}</p>}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
