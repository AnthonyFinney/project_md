"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { TopAnnouncementBar } from "./navbar/TopAnnouncementBar";
import { DesktopSearchInput } from "./navbar/DesktopSearchInput";
import { NavActionIcons } from "./navbar/NavActionIcons";
import { MobileNavDrawer } from "./navbar/MobileNavDrawer";
import { DesktopMegaMenu } from "./navbar/DesktopMegaMenu";

export default function NavBar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [openSubNav, setOpenSubNav] = useState<string | null>(null);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [mobileExpandedSubNav, setMobileExpandedSubNav] = useState<
        string | null
    >(null);

    const navRef = useRef<HTMLElement>(null);
    const isCompactHeader = isScrolled && !isHovered;

    useEffect(() => {
        const isAnyMenuOpen =
            openSubNav !== null ||
            isSearchOpen ||
            isUserMenuOpen ||
            isMobileMenuOpen;

        if (!isAnyMenuOpen) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (
                navRef.current &&
                !navRef.current.contains(event.target as Node)
            ) {
                setOpenSubNav(null);
                setIsSearchOpen(false);
                setIsUserMenuOpen(false);
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () =>
            document.removeEventListener("mousedown", handleClickOutside);
    }, [openSubNav, isSearchOpen, isUserMenuOpen, isMobileMenuOpen]);

    useEffect(() => {
        let lastScrollY = window.scrollY;
        let ticking = false;

        const updateScrollDir = () => {
            if (window.innerWidth < 1024) {
                ticking = false;
                return;
            }

            const currentScrollY = window.scrollY;
            if (currentScrollY < 50) {
                setIsScrolled(false);
            } else if (currentScrollY > lastScrollY + 15) {
                setIsScrolled(true);
            } else if (currentScrollY < lastScrollY - 15) {
                setIsScrolled(false);
            }
            lastScrollY = currentScrollY > 0 ? currentScrollY : 0;
            ticking = false;
        };

        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateScrollDir);
                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <div
                className={`h-[140px] w-full transition-[height] duration-500 ease-in-out ${
                    isCompactHeader ? "lg:h-[108px]" : "lg:h-[160px]"
                }`}
            />

            <nav
                ref={navRef}
                className="fixed top-0 left-0 z-50 flex w-full flex-col bg-white shadow-sm"
                style={{ overflowAnchor: "none" }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <TopAnnouncementBar />

                <div className="relative flex h-[56px] items-center justify-between px-4 after:absolute after:bottom-0 after:left-1/2 after:h-px after:w-[70%] after:-translate-x-1/2 md:px-6 lg:h-[72px] lg:after:bg-black">
                    <div className="flex items-center lg:gap-8">
                        <Link href="/" className="mr-4 flex items-center">
                            <div className="relative h-[70px] w-[80px] text-[#092119] lg:mb-5 lg:ml-10 lg:h-[120px] lg:w-[140px]">
                                <Image
                                    src="/Logo1.svg"
                                    alt="Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </Link>
                    </div>

                    <DesktopSearchInput
                        isOpen={isSearchOpen}
                        query={searchQuery}
                        onOpen={() => {
                            setIsSearchOpen(true);
                            setOpenSubNav(null);
                        }}
                        onClose={() => {
                            setIsSearchOpen(false);
                            setSearchQuery("");
                        }}
                        onQueryChange={setSearchQuery}
                    />

                    <NavActionIcons
                        isCompactHeader={isCompactHeader}
                        isSearchOpen={isSearchOpen}
                        isUserMenuOpen={isUserMenuOpen}
                        isMobileMenuOpen={isMobileMenuOpen}
                        onToggleSearch={() => setIsSearchOpen((prev) => !prev)}
                        onUserMenuOpenChange={setIsUserMenuOpen}
                        onToggleMobileMenu={() =>
                            setIsMobileMenuOpen((prev) => !prev)
                        }
                    />
                </div>

                <MobileNavDrawer
                    isOpen={isMobileMenuOpen}
                    expandedCategory={mobileExpandedSubNav}
                    searchQuery={searchQuery}
                    onSearchQueryChange={setSearchQuery}
                    onToggleCategory={(category) =>
                        setMobileExpandedSubNav((prev) =>
                            prev === category ? null : category,
                        )
                    }
                />

                <DesktopMegaMenu
                    openCategory={openSubNav}
                    isCompactHeader={isCompactHeader}
                    onSelectCategory={setOpenSubNav}
                />
            </nav>
        </>
    );
}
