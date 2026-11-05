import React from "react";
import { ArrowUpRight } from "@/components/common/ArrowIcon";
import { socialLinks } from "@/data/social.data";

export function HeroSocial() {
  return (
    <div className="hero-social reveal">
      <span>ENCONTRE-ME</span>
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          <span>{link.label}</span>
          <ArrowUpRight />
        </a>
      ))}
    </div>
  );
}

