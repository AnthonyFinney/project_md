"use client";

import Link from "next/link";
import {
    Search,
    CircleHelp,
    MapPin,
    Heart,
    User,
    ShoppingBag,
    X,
} from "lucide-react";
import { UserAccountMenu } from "./UserAccountMenu";

interface NavActionIconsProps {
    isCompactHeader: boolean;
    isSearchOpen: boolean;
    isUserMenuOpen: boolean;
    isMobileMenuOpen: boolean;
    wishlistCount?: number;
    cartCount?: number;
    onToggleSearch: () => void;
    onUserMenuOpenChange: (open: boolean) => void;
    onToggleMobileMenu: () => void;
}

export function NavActionIcons({
    isCompactHeader,
    isSearchOpen,
    isUserMenuOpen,
    isMobileMenuOpen,
    wishlistCount = 0,
    cartCount = 0,
    onToggleSearch,
    onUserMenuOpenChange,
    onToggleMobileMenu,
}: NavActionIconsProps) {
    return (
        <div className="flex items-center gap-3 md:gap-5">
            <button
                type="button"
                aria-label="Toggle search"
                className="hidden text-gray-900 hover:text-black lg:block"
                onClick={onToggleSearch}
            >
                <Search className="h-[24px] w-[24px] stroke-[1.2]" />
            </button>

            <Link
                href="#"
                aria-label="Help"
                className="text-gray-900 hover:text-black"
            >
                <CircleHelp className="h-[20px] w-[20px] stroke-[1.2] lg:h-[24px] lg:w-[24px]" />
            </Link>

            <Link
                href="#"
                aria-label="Store locator"
                className="text-gray-900 hover:text-black"
            >
                <MapPin className="h-[20px] w-[20px] stroke-[1.2] lg:h-[24px] lg:w-[24px]" />
            </Link>

            <Link
                href="#"
                aria-label="Wishlist"
                className="relative text-gray-900 hover:text-black"
            >
                <Heart className="h-[20px] w-[20px] stroke-[1.2] lg:h-[24px] lg:w-[24px]" />
                <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#092119] text-[9px] font-bold text-white">
                    {wishlistCount}
                </span>
            </Link>

            <UserAccountMenu
                isOpen={isUserMenuOpen}
                isCompactHeader={isCompactHeader}
                onOpenChange={onUserMenuOpenChange}
            />

            <Link
                href="/account"
                aria-label="Mobile account"
                className="relative text-gray-900 hover:text-black lg:hidden"
            >
                <User className="h-[20px] w-[20px] stroke-[1.2]" />
                <span className="absolute -right-1.5 -top-1.5 flex h-[14px] w-[14px] items-center justify-center rounded-full border border-black bg-[#092119]" />
            </Link>

            <Link
                href="/cart"
                aria-label="Shopping bag"
                className="relative text-gray-900 hover:text-black"
            >
                <ShoppingBag className="h-[20px] w-[20px] stroke-[1.2] lg:h-[24px] lg:w-[24px]" />
                <span className="absolute -right-2 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#092119] text-[9px] font-bold text-white">
                    {cartCount}
                </span>
            </Link>

            <button
                type="button"
                aria-label="Toggle mobile menu"
                className="ml-1 flex h-[24px] w-[24px] items-center justify-center text-gray-900 hover:text-black lg:hidden"
                onClick={onToggleMobileMenu}
            >
                {isMobileMenuOpen ? (
                    <X className="h-[24px] w-[24px] stroke-[1.5]" />
                ) : (
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    >
                        <line x1="3" y1="9" x2="21" y2="9" />
                        <line x1="3" y1="15" x2="21" y2="15" />
                    </svg>
                )}
            </button>
        </div>
    );
}
