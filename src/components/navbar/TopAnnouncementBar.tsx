"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface TopAnnouncementBarProps {
    message?: string;
    onPrev?: () => void;
    onNext?: () => void;
}

export function TopAnnouncementBar({
    message = "Free Shipping on orders.",
    onPrev,
    onNext,
}: TopAnnouncementBarProps) {
    return (
        <div className="flex h-[36px] items-center justify-between bg-transparent px-4 text-[13px] text-gray-800 md:text-xs">
            <button
                type="button"
                aria-label="Previous announcement"
                onClick={onPrev}
                className="p-1 hover:text-black"
            >
                <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
            </button>
            <span className="flex items-center gap-2 text-center font-medium tracking-wide underline underline-offset-4">
                {message}
            </span>
            <button
                type="button"
                aria-label="Next announcement"
                onClick={onNext}
                className="p-1 hover:text-black"
            >
                <ChevronRight className="h-4 w-4 stroke-[1.5]" />
            </button>
        </div>
    );
}
