"use client";

export interface MenuButtonType {
    title: string,
    children: React.ReactNode
    className?: string
}

export default function MenuButton({
    title,
    children,
    className,
}: MenuButtonType) {

    return (
        <div> 
            <button className={className}>
                {children}
                <h2 className="text-xs sm:text-sm md:text-md mt-0.5">{title}</h2>
            </button>
        </div>
    )
}

