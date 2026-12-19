"use client";

import { useState, SyntheticEvent } from "react";
import Link from "next/link";
import {
    Headphones,
    RefreshCw,
    CreditCard,
    Truck,
    ArrowRight,
} from "lucide-react";
import { m, Variants } from "framer-motion";

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.1,
        },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.8,
            ease: [0.25, 1, 0.5, 1],
        },
    },
};

export default function Footer() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<
        "idle" | "loading" | "success" | "error"
    >("idle");
    const [feedback, setFeedback] = useState("");

    async function handleNewsletterSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!email.trim() || status === "loading") return;

        setStatus("loading");
        setFeedback("");

        try {
            const res = await fetch("/api/newsletter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            const data = await res.json();

            if (!res.ok) {
                setStatus("error");
                setFeedback(data.error || "Failed to subscribe");
                return;
            }

            setStatus("success");
            setFeedback(data.message || "Thank you for subscribing");
            setEmail("");
        } catch {
            setStatus("error");
            setFeedback("Network error. Please try again");
        }
    }

    return (
        <footer className="w-full bg-[#0a2319] text-white overflow-hidden">
            {/* Services Row */}
            <div className="border-b border-white/10">
                <m.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.2 }}
                    variants={containerVariants}
                    className="mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-y-10 gap-x-4 px-5 py-10 sm:px-6 lg:px-12 md:flex md:flex-nowrap md:justify-between md:py-12"
                >
                    <m.div
                        variants={itemVariants}
                        className="flex flex-col items-center gap-3 md:w-1/4 text-center"
                    >
                        <Headphones className="h-6 w-6 lg:h-7 lg:w-7 stroke-[1.5]" />
                        <span className="text-[12px] lg:text-[15px] font-medium">
                            Customer Service
                        </span>
                    </m.div>
                    <m.div
                        variants={itemVariants}
                        className="flex flex-col items-center gap-3 md:w-1/4 text-center"
                    >
                        <RefreshCw className="h-6 w-6 lg:h-7 lg:w-7 stroke-[1.5]" />
                        <span className="text-[12px] lg:text-[15px] font-medium">
                            Free Returns
                        </span>
                    </m.div>
                    <m.div
                        variants={itemVariants}
                        className="flex flex-col items-center gap-3 md:w-1/4 text-center"
                    >
                        <CreditCard className="h-6 w-6 lg:h-7 lg:w-7 stroke-[1.5]" />
                        <span className="text-[12px] lg:text-[15px] font-medium">
                            Safe & Secure Payment
                        </span>
                    </m.div>
                    <m.div
                        variants={itemVariants}
                        className="flex flex-col items-center gap-3 md:w-1/4 text-center"
                    >
                        <Truck className="h-6 w-6 lg:h-7 lg:w-7 stroke-[1.5]" />
                        <span className="text-[12px] lg:text-[15px] font-medium">
                            Free Shipping for Members
                        </span>
                    </m.div>
                </m.div>
            </div>

            {/* Main Footer Links & Newsletter */}
            <div className="border-b border-white/10">
                <m.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.1 }}
                    variants={containerVariants}
                    className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row"
                >
                    {/* Newsletter Column */}
                    <m.div
                        variants={itemVariants}
                        className="w-full border-b border-white/10 p-6 sm:p-8 lg:w-[28%] lg:border-b-0 lg:border-r lg:p-12"
                    >
                        <div className="mb-8 lg:mb-10 flex items-center gap-4">
                            <div className="flex h-[70px] w-[70px] lg:h-[88px] lg:w-[88px] shrink-0 items-center justify-center rounded-full border border-white text-center font-serif text-[9px] lg:text-[11px] leading-tight">
                                KRP CLUB
                                <br />
                                KANZA ROYAL PERFUMERY
                            </div>
                            <p className="text-[13px] lg:text-[15px] leading-relaxed">
                                Want exclusive offers & first access to
                                products? Sign up.
                            </p>
                        </div>

                        <form
                            onSubmit={handleNewsletterSubmit}
                            className="flex flex-col"
                        >
                            <div className="flex h-[50px] lg:h-[60px] w-full border border-white/30 bg-transparent">
                                <div className="hidden sm:flex w-[35%] items-center border-r border-white/30 px-4">
                                    <span className="text-[13px] lg:text-[15px] font-semibold">
                                        Email address
                                    </span>
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={status === "loading"}
                                    placeholder="Your Email Address"
                                    className="w-full sm:w-[65%] bg-transparent px-4 text-[13px] lg:text-[15px] text-white outline-none placeholder:text-gray-400 disabled:opacity-50"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="flex h-[50px] lg:h-[64px] w-full items-center justify-center bg-white text-[11px] lg:text-[13px] font-bold tracking-widest text-black transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-70"
                            >
                                {status === "loading" ? (
                                    "SIGNING UP..."
                                ) : (
                                    <>
                                        SIGN UP{" "}
                                        <ArrowRight className="ml-2 h-4 w-4 stroke-[1.5]" />
                                    </>
                                )}
                            </button>
                            {feedback && (
                                <p
                                    className={`mt-2 text-[12px] lg:text-[14px] ${
                                        status === "success"
                                            ? "text-emerald-400"
                                            : "text-red-400"
                                    }`}
                                >
                                    {feedback}
                                </p>
                            )}
                        </form>
                    </m.div>

                    {/* Links & Payments Column */}
                    <m.div
                        variants={itemVariants}
                        className="flex w-full flex-col justify-between border-b border-white/10 p-6 sm:p-8 lg:w-[54%] lg:border-b-0 lg:border-r lg:p-12"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 lg:gap-8">
                            <div className="flex flex-col gap-3">
                                <h4 className="mb-1 md:mb-2 text-[15px] lg:text-[17px] font-semibold">
                                    About Kanza
                                </h4>
                                <Link
                                    href="#"
                                    className="text-[13px] lg:text-[15px] text-gray-300 hover:text-white"
                                >
                                    Kanza Royal Perfumery
                                </Link>
                                <Link
                                    href="#"
                                    className="text-[13px] lg:text-[15px] text-gray-300 hover:text-white"
                                >
                                    Accessibility
                                </Link>
                                <Link
                                    href="#"
                                    className="text-[13px] lg:text-[15px] text-gray-300 hover:text-white"
                                >
                                    Brand Protection
                                </Link>
                                <Link
                                    href="#"
                                    className="text-[13px] lg:text-[15px] text-gray-300 hover:text-white"
                                >
                                    FAQ
                                </Link>
                            </div>

                            <div className="flex flex-col gap-3">
                                <h4 className="mb-1 md:mb-2 text-[15px] lg:text-[17px] font-semibold">
                                    Categories
                                </h4>
                                <Link
                                    href="#"
                                    className="text-[13px] lg:text-[15px] text-gray-300 hover:text-white"
                                >
                                    Browse Collection
                                </Link>
                            </div>

                            <div className="flex flex-col gap-3">
                                <h4 className="mb-1 md:mb-2 text-[15px] lg:text-[17px] font-semibold">
                                    Help & Contacts
                                </h4>
                                <Link
                                    href="#"
                                    className="mb-1 text-[13px] lg:text-[15px] text-gray-300 hover:text-white"
                                >
                                    By phone or whatsapp
                                </Link>
                                <span className="text-[13px] lg:text-[15px] font-semibold">
                                    +880 1557-650304
                                </span>
                                <Link
                                    href="#"
                                    className="mb-1 text-[13px] lg:text-[15px] text-gray-300 hover:text-white"
                                >
                                    By email
                                </Link>
                                <span className="text-[13px] lg:text-[15px] font-semibold">
                                    kanzaroyalperfumery@gmail.com
                                </span>
                            </div>
                        </div>

                        {/* Payment Logos Placeholder */}
                        <div className="mt-12 lg:mt-16 flex flex-wrap items-center gap-4 lg:gap-6 opacity-80">
                            <span className="text-[11px] lg:text-[13px] font-bold text-[#e2136e]">
                                bKash
                            </span>
                            <span className="text-[11px] lg:text-[13px] font-bold text-[#f6921e]">
                                Nagad
                            </span>
                            <span className="text-[11px] lg:text-[13px] font-bold text-[#8c3494]">
                                Rocket
                            </span>
                            <span className="text-[11px] lg:text-[13px] font-bold text-[#ffd600]">
                                Upay
                            </span>
                            <span className="text-[11px] lg:text-[13px] font-bold italic">
                                VISA
                            </span>
                            <span className="text-[10px] lg:text-[13px] font-bold">
                                MasterCard
                            </span>
                            <span className="text-[10px] lg:text-[13px] font-bold">
                                AMEX
                            </span>
                            <span className="text-[10px] lg:text-[13px] font-bold">
                                DBBL Nexus
                            </span>
                        </div>
                    </m.div>

                    {/* Socials Column */}
                    <m.div
                        variants={itemVariants}
                        className="flex w-full flex-row flex-wrap lg:flex-col gap-5 p-6 sm:p-8 lg:w-[18%] lg:p-12"
                    >
                        <Link
                            href="https://www.instagram.com/kanza_royal_perfumery"
                            className="flex items-center gap-3 text-[13px] lg:text-[15px] text-gray-300 hover:text-white hover:underline"
                        >
                            <span className="flex h-4 w-4 items-center justify-center font-bold text-sm lg:text-base">
                                Ig
                            </span>{" "}
                            <span className="hidden lg:inline">Instagram</span>
                        </Link>
                        <Link
                            href="https://www.facebook.com/profile.php?id=61566971972126"
                            className="flex items-center gap-3 text-[13px] lg:text-[15px] text-gray-300 hover:text-white hover:underline"
                        >
                            <span className="flex h-4 w-4 items-center justify-center font-bold text-sm lg:text-base">
                                f
                            </span>{" "}
                            <span className="hidden lg:inline">Facebook</span>
                        </Link>
                    </m.div>
                </m.div>
            </div>

            {/* Giant Text */}
            <m.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                variants={containerVariants}
                className="flex w-full overflow-hidden bg-[#0a2319] py-6 lg:py-8 lobster-two"
            >
                <m.div variants={itemVariants} className="w-full select-none">
                    <svg
                        viewBox="0 0 1000 180"
                        className="w-full h-auto fill-[#ffffff]"
                        preserveAspectRatio="xMidYMid meet"
                    >
                        <text
                            x="500"
                            y="155"
                            textAnchor="middle"
                            fontSize="210"
                            letterSpacing="20"
                        >
                            KANZA
                        </text>
                    </svg>
                </m.div>
            </m.div>

            {/* Bottom Legal Bar */}
            <div className="w-full bg-white py-6">
                <m.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.5 }}
                    variants={containerVariants}
                    className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between px-5 text-[11px] lg:text-[13px] font-medium text-gray-500 lg:flex-row sm:px-6 lg:px-12"
                >
                    <m.div
                        variants={itemVariants}
                        className="mb-5 flex flex-wrap justify-center gap-4 sm:gap-6 lg:mb-0 text-center"
                    >
                        <Link href="#" className="hover:text-black">
                            Sitemap
                        </Link>
                        <Link href="#" className="hover:text-black">
                            Terms & Conditions
                        </Link>
                        <Link href="#" className="hover:text-black">
                            Privacy policy
                        </Link>
                        <Link href="#" className="hover:text-black">
                            Size guide
                        </Link>
                        <Link href="#" className="hover:text-black">
                            Cookie Settings
                        </Link>
                    </m.div>
                    <m.div
                        variants={itemVariants}
                        className="flex cursor-pointer items-center gap-2 hover:text-black"
                    >
                        <div className="flex h-[14px] w-[20px] items-center justify-center overflow-hidden rounded-[2px] border border-gray-200">
                            {/* Fake Bangladesh Flag */}
                            <div className="h-full w-full bg-[#006a4e] relative flex items-center justify-center">
                                <div className="h-[8px] w-[8px] rounded-full bg-[#f42a41] absolute left-[4px]" />
                            </div>
                        </div>
                        <span className="text-black transition-colors hover:underline">
                            Bangladesh
                        </span>
                    </m.div>
                </m.div>
            </div>
        </footer>
    );
}
