import {ComponentPropsWithoutRef, ComponentType, ElementType, SVGProps} from "react";
import {cn} from "./utils";


type IconBadgeProps<T extends ElementType> = {
    as?: T;
    icon: ComponentType<SVGProps<SVGSVGElement>>;
    iconColor?: string;
    className?: string;
    iconClassName?: string;
} & ComponentPropsWithoutRef<T>;

export function IconBadge<T extends ElementType = "div">({
                                                             as,
                                                             icon: Icon,
                                                             iconColor,
                                                             className,
                                                             iconClassName,
                                                             ...props
                                                         }: IconBadgeProps<T>) {
    const Component = as || "div";

    return (
        <Component
            className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full bg-muted will-change-transform transition-[transform,box-shadow,background-color,border-color,color,opacity] duration-200 ease-out hover:bg-accent hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                className
            )}
            {...props}
        >
            <Icon
                className={cn("h-5 w-5", iconClassName)}
                style={iconColor ? {color: iconColor} : undefined}
            />
        </Component>
    );

}
