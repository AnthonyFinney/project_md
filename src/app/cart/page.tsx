"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ShoppingBag, ArrowLeft, ArrowRight, Heart, Eye } from "lucide-react";
import { m, Variants } from "framer-motion";
import Image from "next/image";
import productsData from "../../../products.json";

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

export interface Product {
    _id: {
        $oid: string;
    };
    name: string;
    image: string;
}

export interface TrendingSectionProps {
    /** Optional array of products to display. Defaults to products from products.json */
    products?: Product[];
}

export default function CartPage({
    products = productsData as Product[],
}: TrendingSectionProps) {
    const [displayProducts, setDisplayProducts] = useState<Product[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setDisplayProducts(
            [...products].sort(() => 0.5 - Math.random()).slice(0, 8),
        );
    }, [products]);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const scrollAmount = 320;
            scrollRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    return (
        <main className="flex-1 flex flex-col">
            {/* Empty Cart Banner */}
            <section className="w-full bg-[#f4f4f4] flex flex-col items-center justify-center py-[100px]">
                <div className="flex flex-col items-center max-w-[600px] text-center px-6">
                    <ShoppingBag className="w-12 h-12 stroke-[1.2] text-[#092119] mb-5" />
                    <h1 className="text-[26px] font-serif text-[#092119] mb-3">
                        Your cart is empty.
                    </h1>
                    <p className="text-[15px] text-[#004751] mb-8 font-medium">
                        You should have a look at our brand new collection,
                        you&apos;ll certainly find something you need.
                    </p>
                    <Link
                        href="/products"
                        className="bg-[#092119] text-white px-8 py-3.5 text-[13px] font-bold tracking-wider hover:bg-black transition-colors"
                    >
                        START SHOPPING
                    </Link>
                </div>
            </section>

            {/* Recommended Section (TrendingSection carousel structure) */}
            <m.section
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                variants={containerVariants}
                className="mx-auto w-full max-w-[1440px] px-6 py-20 overflow-hidden"
            >
                <m.div
                    variants={itemVariants}
                    className="mb-8 flex items-end justify-between"
                >
                    <h2 className="text-[32px] lobster-two tracking-tight text-[#0a2319]">
                        You may also be interested in
                    </h2>
                    <div className="flex gap-[6px]">
                        <button
                            onClick={() => scroll("left")}
                            className="flex h-10 w-10 items-center justify-center border border-black text-black hover:bg-gray-50 transition-colors"
                        >
                            <ArrowLeft className="h-[18px] w-[18px] stroke-[1.5]" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            className="flex h-10 w-10 items-center justify-center border border-black text-black hover:bg-gray-50 transition-colors"
                        >
                            <ArrowRight className="h-[18px] w-[18px] stroke-[1.5]" />
                        </button>
                    </div>
                </m.div>

                <div
                    ref={scrollRef}
                    className="flex w-full gap-5 overflow-x-auto overflow-y-hidden pb-8 hide-scrollbar scroll-smooth"
                >
                    {displayProducts.map((product, index) => (
                        <m.div
                            key={index}
                            variants={itemVariants}
                            className="group flex min-w-[300px] flex-1 flex-col"
                        >
                            <Link
                                href={`/products/${product._id.$oid}`}
                                className="flex h-full w-full flex-col"
                            >
                                <div className="relative mb-4 aspect-[3/4] w-full overflow-hidden bg-[#ebebeb]">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover object-top"
                                    />
                                </div>
                                <span className="text-[15px] font-medium text-[#0a2319] underline decoration-1 underline-offset-[6px] hover:decoration-2">
                                    {product.name}
                                </span>
                            </Link>
                        </m.div>
                    ))}
                    {/* Fill empty spaces if we have fewer than 4 products */}
                    {displayProducts.length === 0 &&
                        Array.from({ length: 4 }).map((_, index) => (
                            <m.div
                                key={`skeleton-${index}`}
                                variants={itemVariants}
                                className="group flex min-w-[300px] flex-1 flex-col"
                            >
                                <div className="relative mb-4 aspect-[3/4] w-full overflow-hidden bg-[#ebebeb] animate-pulse rounded-sm" />
                                <div className="h-4 bg-[#ebebeb] animate-pulse w-3/4 rounded-sm" />
                            </m.div>
                        ))}
                </div>
            </m.section>
        </main>
    );
}
