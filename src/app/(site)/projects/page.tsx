import { redirect } from "next/navigation";

// Redirecionamento permanente da rota legada /projects para /projetos
export default function Page() {
    redirect("/projetos");
}
