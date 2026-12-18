"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import Hero from "@/components/Hero";
import TrendingSection from "@/components/TrendingSection";
import TournamentSection from "@/components/TournamentSection";
import BestSellersSection from "@/components/BestSellersSection";
import CampaignSection from "@/components/CampaignSection";
import WeAreLacosteSection from "@/components/WeAreLacosteSection";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
    useEffect(() => {
        const prefersReduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        let lenis: InstanceType<typeof Lenis> | null = null;
        let lenisTicker: ((time: number) => void) | null = null;
        if (!prefersReduced) {
            lenis = new Lenis({
                duration: 1.05,
                easing: (t: number) =>
                    Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
            });
            lenis.on("scroll", ScrollTrigger.update);
            lenisTicker = (time: number) => {
                lenis?.raf(time * 1000);
            };
            gsap.ticker.add(lenisTicker);
            gsap.ticker.lagSmoothing(0);
        }
    });

    return (
        <main className="flex min-h-screen flex-col">
            <Hero />
            <TrendingSection />
            <TournamentSection />
            <BestSellersSection />
            <CampaignSection />
            <WeAreLacosteSection />
        </main>
    );
}
