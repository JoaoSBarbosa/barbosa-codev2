"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { NavItem } from "@/types/navigation.types";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { MobileMenu } from "./MobileMenu";

interface HeaderProps {
  navItems: NavItem[];
  activeSection: string;
}

export function Header({ navItems, activeSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === activeSection)
  );

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <Link
          className="monogram"
          href="#inicio"
          aria-label="João Barbosa — início"
        >
          JB<span>/</span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "active" : ""}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div
            className="nav-status"
            aria-label={`Seção ${activeIndex + 1} de ${navItems.length}`}
          >
            <span>0{activeIndex + 1}</span>
            <i aria-hidden="true" />
            <span>0{navItems.length}</span>
          </div>

          <ThemeToggle />

          <button
            className="menu-trigger"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "Fechar" : "Índice"}
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={closeMenu}
        navItems={navItems}
      />
    </>
  );
}

