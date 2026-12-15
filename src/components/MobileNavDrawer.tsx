"use client";

import Link from "next/link";
import { Search, ChevronDown, CircleHelp, MapPin } from "lucide-react";
import { SUB_NAV_DATA } from "./navData";

interface MobileNavDrawerProps {
    isOpen: boolean;
    expandedCategory: string | null;
    searchQuery: string;
    onSearchQueryChange: (value: string) => void;
    onToggleCategory: (category: string) => void;
}

export function MobileNavDrawer({
    isOpen,
    expandedCategory,
    searchQuery,
    onSearchQueryChange,
    onToggleCategory,
}: MobileNavDrawerProps) {
    return (
        <>
            <div className="flex h-[48px] w-full items-center border-b border-black bg-transparent px-4 lg:hidden">
                <Search className="mr-3 h-[18px] w-[18px] stroke-[1.5] text-gray-600" />
                <input
                    type="text"
                    placeholder="Find a product"
                    className="flex-1 bg-transparent text-[15px] text-gray-900 outline-none placeholder:text-[#333]"
                    value={searchQuery}
                    onChange={(e) => onSearchQueryChange(e.target.value)}
                />
            </div>

            <div
                className={`bg-metallic-nav absolute top-[140px] left-0 w-full origin-top overflow-hidden border-b shadow-lg transition-all duration-300 ease-in-out lg:hidden ${
                    isOpen
                        ? "max-h-[calc(100vh-140px)] border-black opacity-100"
                        : "pointer-events-none max-h-0 border-transparent opacity-0"
                }`}
            >
                <div className="flex max-h-[calc(100vh-140px)] w-full flex-col overflow-y-auto overscroll-contain">
                    <div className="flex flex-col px-6 py-2">
                        {Object.entries(SUB_NAV_DATA).map(([name, data]) => {
                            const isExpanded = expandedCategory === name;
                            return (
                                <div
                                    key={name}
                                    className="border-b border-black last:border-0"
                                >
                                    <button
                                        type="button"
                                        className="flex w-full items-center justify-between py-4 text-[15px] font-medium text-gray-900"
                                        onClick={() => onToggleCategory(name)}
                                    >
                                        {name}
                                        <ChevronDown
                                            className={`h-4 w-4 transition-transform duration-300 ${
                                                isExpanded ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>

                                    <div
                                        className={`overflow-hidden transition-all duration-300 ${
                                            isExpanded
                                                ? "mb-4 max-h-[500px]"
                                                : "max-h-0"
                                        }`}
                                    >
                                        <div className="flex flex-col gap-3 border-l-2 border-black pl-4">
                                            <Link
                                                href="#"
                                                className="mt-2 text-[14px] font-semibold text-gray-900"
                                            >
                                                {data.title}
                                            </Link>
                                            {data.links.map((link) => (
                                                <Link
                                                    key={link}
                                                    href="#"
                                                    className="text-[14px] text-gray-600"
                                                >
                                                    {link}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex flex-col gap-5 border-t border-black bg-transparent p-6 pb-12">
                        <Link
                            href="#"
                            className="flex items-center gap-3 text-[14px] font-medium text-gray-900"
                        >
                            <CircleHelp className="h-5 w-5 stroke-[1.5]" /> Help
                            & Support
                        </Link>
                        <Link
                            href="#"
                            className="flex items-center gap-3 text-[14px] font-medium text-gray-900"
                        >
                            <MapPin className="h-5 w-5 stroke-[1.5]" /> Store
                            Locator
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
