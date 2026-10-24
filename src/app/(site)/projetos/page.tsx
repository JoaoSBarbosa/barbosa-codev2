import type { Metadata } from "next";
import { ProjectsPage } from "@/sections/projects-page/projects-page";

export const metadata: Metadata = {
    title: "Projetos | Portfólio de João Barbosa",
    description:
        "Projetos, estudos e soluções desenvolvidas por João Barbosa com frontend, backend e arquitetura de software.",
};

export default function Page() {
    return <ProjectsPage />;
}
