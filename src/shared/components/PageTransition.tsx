"use client";

import {AnimatePresence, motion} from "motion/react";
import {usePathname} from "next/navigation";
import {ReactNode} from "react";
import {usePrefersReducedMotion} from "@/shared/hooks/usePrefersReducedMotion";

export function PageTransition({children}: { children: ReactNode }) {
    const pathname = usePathname();
    const reducedMotion = usePrefersReducedMotion();

    const duration = reducedMotion ? 0 : 0.22;
    const y = reducedMotion ? 0 : 10;

    return (
        <AnimatePresence mode="wait" initial={false}>
            <motion.main
                key={pathname}
                initial={{opacity: 0, y}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -y}}
                transition={{duration, ease: "easeOut"}}
            >
                {children}
            </motion.main>
        </AnimatePresence>
    );
}

