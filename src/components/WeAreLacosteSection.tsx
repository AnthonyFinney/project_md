"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { m, px, Variants } from "framer-motion";

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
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

export default function WeAreLacosteSection() {
    return (
        <m.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={containerVariants}
            className="w-full  py-10 md:py-20 pb-16 md:pb-32 overflow-hidden"
        >
            <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-12">
                {/* Header Row */}
                <m.div
                    variants={itemVariants}
                    className="mb-4 md:mb-6 flex w-full items-center md:items-end justify-between"
                >
                    <h2 className="flex flex-wrap items-center gap-3 text-[26px] lobster-two tracking-tight text-[#0a2319] md:text-[32px]">
                        Kanza Royal Perfumery
                    </h2>

                    {/* Desktop Pagination (hidden on mobile) */}
                    <div className="hidden md:flex items-center gap-4 text-sm font-semibold text-[#0a2319]">
                        <button className="text-gray-300 hover:text-black transition-colors">
                            <ChevronLeft className="h-[18px] w-[18px] stroke-[1.5]" />
                        </button>
                        <span className="text-[13px] tracking-widest">
                            1 / 7
                        </span>
                        <button className="hover:text-black transition-colors">
                            <ChevronRight className="h-[18px] w-[18px] stroke-[1.5]" />
                        </button>
                    </div>
                </m.div>

                {/* Content Row */}
                <div className="flex w-full flex-col lg:flex-row lg:items-end justify-between">
                    {/* Left Image Area */}
                    <div className="w-full lg:w-[60%]">
                        <div className="relative aspect-[4/5] md:aspect-[1.35/1] w-full bg-[#f4f4f4] overflow-hidden">
                            <m.div
                                initial={{ scale: 1.05, filter: "blur(10px)" }}
                                whileInView={{ scale: 1, filter: "blur(0px)" }}
                                transition={{
                                    duration: 1.5,
                                    ease: [0.25, 1, 0.5, 1],
                                }}
                                viewport={{ once: false }}
                                className="absolute inset-0"
                            >
                                <Image
                                    src="/WeAreLacosteSection.jpg" // placeholder
                                    alt="Man playing tennis"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                    className="object-cover"
                                    loading="eager"
                                />
                            </m.div>
                        </div>
                    </div>

                    {/* Right Text Area */}
                    <div className="w-full lg:w-[32%] flex flex-col pt-6 md:pt-10 lg:pt-0 md:mr-auto md:ml-10 relative">
                        <m.h3
                            variants={itemVariants}
                            className="mb-3 md:mb-4 text-[24px] lora tracking-tight text-[#0a2319] md:text-[32px]"
                        >
                            Symbol Of Quality We Make Your Life Full Of Style
                        </m.h3>
                        <m.p
                            variants={itemVariants}
                            className="mb-8 md:mb-10 text-[15px] leading-[1.6] text-[#333] md:text-[#4a4a4a]"
                        >
                            Lacoste reaffirms what defines its identity: a style
                            born from tennis, carried by a free, effortless
                            French elegance in motion. A way of approaching
                            sport beyond performance: as an attitude, a gesture,
                            a way of playing and of living.
                        </m.p>
                        <m.button
                            variants={itemVariants}
                            className="w-fit bg-[#092119] px-6 py-3.5 md:px-8 md:py-[14px] text-[11px] md:text-[12px] font-bold tracking-widest text-white transition-colors hover:bg-black"
                        >
                            SHOP NEW ARRIVALS
                        </m.button>

                        {/* Mobile Pagination (hidden on desktop) */}
                        <m.div
                            variants={itemVariants}
                            className="mt-12 flex w-full items-center justify-end gap-3 text-sm font-semibold text-[#0a2319] md:hidden"
                        >
                            <button className="text-gray-300 hover:text-black transition-colors">
                                <ChevronLeft className="h-[22px] w-[22px] stroke-[1]" />
                            </button>
                            <span className="text-[14px] tracking-widest">
                                1 / 7
                            </span>
                            <button className="text-black hover:text-gray-600 transition-colors">
                                <ChevronRight className="h-[22px] w-[22px] stroke-[1]" />
                            </button>
                        </m.div>
                    </div>
                </div>
            </div>
        </m.section>
    );
}
