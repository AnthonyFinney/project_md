"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NAV_CATEGORIES, SUB_NAV_DATA } from "./navData";

interface DesktopMegaMenuProps {
    openCategory: string | null;
    isCompactHeader: boolean;
    onSelectCategory: (category: string | null) => void;
}

export function DesktopMegaMenu({
    openCategory,
    isCompactHeader,
    onSelectCategory,
}: DesktopMegaMenuProps) {
    const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const activeData = openCategory ? SUB_NAV_DATA[openCategory] : undefined;

    const clearCloseTimeout = () => {
        if (closeTimeoutRef.current) {
            clearTimeout(closeTimeoutRef.current);
            closeTimeoutRef.current = null;
        }
    };

    const handleOpenCategory = (category: string) => {
        clearCloseTimeout();
        onSelectCategory(category);
    };

    const handleScheduleClose = () => {
        clearCloseTimeout();
        closeTimeoutRef.current = setTimeout(() => {
            onSelectCategory(null);
        }, 120);
    };

    return (
        <div onMouseLeave={handleScheduleClose}>
            <div
                className={`hidden w-full items-center justify-center gap-9 overflow-hidden bg-transparent transition-all duration-500 ease-in-out lg:flex ${
                    isCompactHeader
                        ? "h-0 border-transparent opacity-0"
                        : "h-[52px] border-b border-black opacity-100"
                }`}
            >
                {NAV_CATEGORIES.map((name) => {
                    const isActive = openCategory === name;
                    return (
                        <button
                            key={name}
                            type="button"
                            onMouseEnter={() => handleOpenCategory(name)}
                            onFocus={() => handleOpenCategory(name)}
                            onClick={() =>
                                onSelectCategory(isActive ? null : name)
                            }
                            aria-expanded={isActive}
                            className={`flex items-center gap-1.5 text-[14px] font-medium tracking-tight transition-colors outline-none hover:text-black ${
                                isActive ? "text-black" : "text-gray-500"
                            }`}
                        >
                            {name}
                            <ChevronDown
                                className={`h-[14px] w-[14px] stroke-[2] transition-transform duration-300 ${
                                    isActive ? "rotate-180" : ""
                                }`}
                            />
                        </button>
                    );
                })}
            </div>

            <div
                onMouseEnter={clearCloseTimeout}
                className={`bg-metallic-nav absolute left-0 hidden w-full origin-top overflow-hidden border-b shadow-lg transition-all duration-500 ease-in-out lg:block ${
                    isCompactHeader ? "top-[108px]" : "top-[160px]"
                } ${
                    openCategory
                        ? "max-h-[1200px] border-black opacity-100"
                        : "pointer-events-none max-h-0 border-transparent opacity-0"
                }`}
            >
                <div className="flex h-[380px] w-full">
                    <div className="w-[26%] border-r border-black">
                        <div className="border-b border-black pt-8 pb-6">
                            <Link
                                href="/products"
                                onClick={() => onSelectCategory(null)}
                                className="pl-10 text-[14px] text-gray-900 transition-colors hover:text-gray-600"
                            >
                                {activeData?.title}
                            </Link>
                        </div>
                        <div className="flex flex-col gap-4 pt-6 pl-10">
                            {activeData?.sidebarLinks.map((link) => (
                                <Link
                                    key={link}
                                    href="/products"
                                    onClick={() => onSelectCategory(null)}
                                    className="text-[14px] text-gray-600 transition-colors hover:text-gray-900"
                                >
                                    {link}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex w-[20%] flex-col gap-4 pt-8 pl-10">
                        {activeData?.links.map((link) => (
                            <Link
                                key={link}
                                href="/products"
                                onClick={() => onSelectCategory(null)}
                                className="text-[14px] text-[#004751] hover:underline hover:underline-offset-4"
                            >
                                {link}
                            </Link>
                        ))}
                    </div>

                    <div className="flex flex-1 flex-col">
                        <div className="w-full flex-1 overflow-hidden bg-transparent">
                            {activeData?.imgSrc && openCategory && (
                                <img
                                    src={activeData.imgSrc}
                                    alt={openCategory}
                                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                                />
                            )}
                        </div>
                        <div className="ml-10 flex h-[70px] items-center justify-start">
                            <p className="text-[14px] text-[#004751]">
                                {activeData?.imgText}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
