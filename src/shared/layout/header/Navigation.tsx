"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { ThemeToggle } from "../../components/ThemeToggle";
import { navigationItems } from "./data/navigation-items.data";

type NavigationItem = (typeof navigationItems)[number];

const focusStyles =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function BrandLink() {
    return (
        <a
            href="/#conteudo"
            className={`flex h-11 w-32 items-center rounded-md transition-opacity hover:opacity-85 sm:h-12 sm:w-36 lg:h-14 lg:w-48 ${focusStyles}`}
            aria-label="Ir para o início da página"
        >
            <Image
                src="/assets/img/logo.svg"
                alt="Barbosa Code — logo"
                width={192}
                height={56}
                priority
                className="h-full w-full object-contain"
            />
        </a>
    );
}

function NavigationLink({
    item,
    onClick,
}: {
    item: NavigationItem;
    onClick?: () => void;
}) {
    const href = item.href.startsWith("#") ? `/${item.href}` : item.href;

    return (
        <a
            href={href}
            className={`relative rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-foreground/8 hover:text-foreground
                md:after:absolute md:after:bottom-0.5 md:after:left-3 md:after:right-3 md:after:h-0.5 md:after:origin-left md:after:scale-x-0 md:after:rounded-full md:after:bg-primary md:after:transition-transform md:after:duration-200
                md:hover:after:scale-x-100 md:focus-visible:after:scale-x-100 ${focusStyles}`}
            onClick={onClick}
        >
            {item.label}
        </a>
    );
}

function DesktopNavigation() {
    return (
        <div className="hidden items-center gap-1 md:flex">
            {navigationItems.map((item) => (
                <NavigationLink key={item.href} item={item} />
            ))}
            <div className="ml-3">
                <ThemeToggle />
            </div>
        </div>
    );
}

function MobileMenuButton({
    isOpen,
    onClick,
}: {
    isOpen: boolean;
    onClick: () => void;
}) {
    const Icon = isOpen ? X : Menu;

    return (
        <button
            type="button"
            className={`flex h-10 w-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-foreground/10 ${focusStyles}`}
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            aria-label={isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
            onClick={onClick}
        >
            <Icon className="h-5 w-5" aria-hidden="true" />
        </button>
    );
}

function MobileNavigation({ onNavigate }: { onNavigate: () => void }) {
    return (
        <div
            id="menu-mobile"
            role="dialog"
            aria-label="Menu de navegação"
            className="border-t border-border bg-background shadow-lg md:hidden motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-200"
        >
            <div className="container mx-auto flex flex-col gap-1 px-4 py-4">
                {navigationItems.map((item) => (
                    <NavigationLink key={item.href} item={item} onClick={onNavigate} />
                ))}
            </div>
        </div>
    );
}

export function Navigation() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        function handleScroll() {
            setScrolled(window.scrollY > 16);
        }

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`section-band-dark sticky top-0 z-50 border-b border-border bg-background transition-shadow duration-200 ${
                scrolled ? "shadow-md" : "shadow-none"
            }`}
        >
            <nav
                className="container mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 md:px-6 lg:px-8"
                aria-label="Navegação principal"
            >
                <BrandLink />
                <DesktopNavigation />
                <div className="flex items-center gap-2 md:hidden">
                    <ThemeToggle />
                    <MobileMenuButton
                        isOpen={mobileMenuOpen}
                        onClick={() => setMobileMenuOpen((open) => !open)}
                    />
                </div>
            </nav>

            {mobileMenuOpen && (
                <MobileNavigation onNavigate={() => setMobileMenuOpen(false)} />
            )}
        </header>
    );
}
