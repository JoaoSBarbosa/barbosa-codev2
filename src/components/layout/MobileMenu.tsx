"use client";

import React from "react";
import { NavItem } from "@/types/navigation.types";
import { ArrowUpRight } from "@/components/common/ArrowIcon";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
}

export function MobileMenu({ isOpen, onClose, navItems }: MobileMenuProps) {
  return (
    <div
      id="mobile-menu"
      className={`mobile-menu ${isOpen ? "is-open" : ""}`}
      aria-hidden={!isOpen}
    >
      <div className="mobile-menu-header">
        <p>Navegação / {new Date().getFullYear()}</p>
      </div>

      <nav aria-label="Navegação móvel">
        {navItems.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
          >
            <span>0{index + 1}</span>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="mobile-menu-footer">
        <a
          href="#contato"
          onClick={onClose}
          tabIndex={isOpen ? 0 : -1}
        >
          Enviar mensagem <ArrowUpRight />
        </a>
        <span>São Paulo · Brasil</span>
      </div>
    </div>
  );
}

