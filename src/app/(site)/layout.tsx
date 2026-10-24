import {Navigation} from "@/shared/layout/header/Navigation";
import {SiteFooter} from "@/shared/layout/footer/SiteFooter";
import {PageTransition} from "@/shared/components/PageTransition";

export default function SiteLa({children}: Readonly<{ children: React.ReactNode }>) {
    return (
        <div>
            <Navigation/>
            <PageTransition>{children}</PageTransition>
            <SiteFooter/>
        </div>
    )
}
