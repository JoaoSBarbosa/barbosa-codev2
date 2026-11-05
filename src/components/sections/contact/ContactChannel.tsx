import React from "react";
import { SocialLink } from "@/types/social.types";
import { ArrowUpRight } from "@/components/common/ArrowIcon";

interface ContactChannelProps {
  channel: SocialLink;
}

export function ContactChannel({ channel }: ContactChannelProps) {
  const isExternal = channel.href.startsWith("http");

  return (
    <a
      className="reveal"
      href={channel.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label={`Entrar em contato via ${channel.label}: ${channel.username}`}
    >
      <span>
        <small>{channel.number}</small>
        {channel.label}
      </span>
      <strong>{channel.username}</strong>
      <ArrowUpRight />
    </a>
  );
}

