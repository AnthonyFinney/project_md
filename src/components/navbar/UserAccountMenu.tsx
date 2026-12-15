"use client";

import { useRef } from "react";
import Link from "next/link";
import { User, X, Package } from "lucide-react";

interface UserAccountMenuProps {
    isOpen: boolean;
    isCompactHeader: boolean;
    onOpenChange: (open: boolean) => void;
}

export function UserAccountMenu({
    isOpen,
    isCompactHeader,
    onOpenChange,
}: UserAccountMenuProps) {
    const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleMouseEnter = () => {
        if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
        onOpenChange(true);
    };

    const handleMouseLeave = () => {
        closeTimeoutRef.current = setTimeout(() => {
            onOpenChange(false);
        }, 150);
    };

    return (
        <div
            className="group relative -mx-2 hidden h-full cursor-pointer items-center px-2 lg:flex z-[80]"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <Link
                href="#"
                aria-label="Account"
                className="peer relative text-gray-900 hover:text-black"
            >
                <User className="h-[24px] w-[24px] stroke-[1.2]" />
            </Link>

            <div
                className={`bg-metallic-nav fixed right-0 z-[60] w-[580px] overflow-y-auto border-l border-black shadow-[-10px_0_30px_rgba(0,0,0,0.05)] transition-all duration-300 ease-in-out cursor-default ${
                    isCompactHeader
                        ? "top-[108px] h-[calc(100vh-108px)]"
                        : "top-[160px] h-[calc(100vh-160px)]"
                } ${
                    isOpen
                        ? "visible translate-x-0 opacity-100"
                        : "pointer-events-none invisible translate-x-8 opacity-0"
                }`}
            >
                <div className="flex h-full flex-col p-10">
                    <div className="mb-8 flex items-center justify-between">
                        <h2 className="flex items-center gap-3 font-serif text-[24px] text-gray-900">
                            <User className="h-6 w-6 stroke-[1.2]" />
                            Sign in / Sign up
                        </h2>
                        <button
                            type="button"
                            aria-label="Close account menu"
                            className="text-gray-400 transition-colors hover:text-black"
                            onClick={() => onOpenChange(false)}
                        >
                            <X className="h-5 w-5 stroke-[1.5]" />
                        </button>
                    </div>

                    <div className="flex flex-col gap-6">
                        <div>
                            <h3 className="mb-2 text-[15px] font-medium text-gray-900">
                                Already a member?
                            </h3>
                            <p className="pr-4 text-[14px] leading-relaxed text-gray-600">
                                Sign in for a personalized experience and access
                                to all your benefits and offers.
                            </p>
                        </div>
                        <button
                            type="button"
                            className="w-max bg-[#092119] px-8 py-3 text-[13px] font-bold tracking-wide text-white transition-colors hover:bg-black"
                        >
                            LOG IN
                        </button>
                        <p className="text-[14px] text-gray-600">
                            Not a customer yet?{" "}
                            <Link
                                href="#"
                                className="font-medium text-gray-900 underline decoration-1 underline-offset-4 hover:decoration-2"
                            >
                                Create an account
                            </Link>
                        </p>
                    </div>

                    <div className="mt-10 border-t border-black pt-6">
                        <Link
                            href="#"
                            className="group/guest flex items-center gap-4 text-gray-900 transition-colors hover:text-gray-600"
                        >
                            <Package className="h-[22px] w-[22px] stroke-[1.2]" />
                            <span className="text-[14px] font-medium underline-offset-4 group-hover/guest:underline">
                                Looking for a guest checkout order?
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
