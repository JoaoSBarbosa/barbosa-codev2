import { redirect } from "next/navigation";

// Redirecionamento permanente da rota legada /about para /sobre
export default function Page() {
    redirect("/sobre");
}
