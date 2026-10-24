import type { Metadata } from "next";
import { AboutPage } from "@/sections/about-page/about-page";

export const metadata: Metadata = {
    title: "Sobre | Portfólio de João Barbosa",
    description:
        "Conheça a trajetória profissional, formação e estudos de João Barbosa como desenvolvedor fullstack.",
};

export default function Page() {
    return <AboutPage />;
}
