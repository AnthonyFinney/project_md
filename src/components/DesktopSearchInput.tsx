"use client";

import { Search, X } from "lucide-react";

interface DesktopSearchInputProps {
    isOpen: boolean;
    query: string;
    onOpen: () => void;
    onClose: () => void;
    onQueryChange: (value: string) => void;
}

export function DesktopSearchInput({
    isOpen,
    query,
    onOpen,
    onClose,
    onQueryChange,
}: DesktopSearchInputProps) {
    return (
        <div
            onClick={onOpen}
            className={`hidden items-center transition-all duration-300 lg:flex ${
                isOpen
                    ? "mx-8 flex-1 border border-black bg-transparent px-4 py-2.5"
                    : "ml-8 w-[380px] border-b border-black pb-1.5"
            }`}
        >
            <Search className="h-[22px] w-[22px] stroke-[1.5] text-gray-800" />
            <input
                type="text"
                placeholder="Find a product"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                className="ml-3 w-full bg-transparent text-[15px] outline-none placeholder:text-gray-800"
            />
            {isOpen && (
                <div className="ml-auto flex items-center gap-3">
                    {query && (
                        <button
                            type="button"
                            className="text-[13px] text-gray-500 hover:text-black"
                            onClick={(e) => {
                                e.stopPropagation();
                                onQueryChange("");
                            }}
                        >
                            Reset
                        </button>
                    )}
                    <button
                        type="button"
                        aria-label="Close search"
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-[#004751] text-white"
                        onClick={(e) => {
                            e.stopPropagation();
                            onClose();
                        }}
                    >
                        <X className="h-3 w-3 stroke-[3]" />
                    </button>
                </div>
            )}
        </div>
    );
}
