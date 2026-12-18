export interface SubNavItem {
    title: string;
    sidebarLinks: string[];
    links: string[];
    imgText: string;
    imgSrc: string;
}

export const SUB_NAV_DATA: Record<string, SubNavItem> = {
    "New In": {
        title: "See All New Arrivals",
        sidebarLinks: [
            "Discover The Collection",
            "Seasonal Signatures",
            "Master Perfumer Blends",
            "Online Exclusives",
        ],
        links: ["New Perfumes", "New Attars", "New Oud Wood", "Discovery Sets"],
        imgText: "New Seasonal Fragrances",
        imgSrc: "/images/subNav/Bottle_in_rainforest_area_202605111301.jpeg",
    },
    Perfumes: {
        title: "See All Perfumes",
        sidebarLinks: [
            "Fragrance Notes Guide",
            "Eau de Parfum",
            "Extrait de Parfum",
            "Niche Collection",
        ],
        links: [
            "Woody & Spicy",
            "Floral & Fruity",
            "Fresh & Aquatic",
            "Oriental & Amber",
        ],
        imgText: "The Signature Perfume Collection",
        imgSrc: "/images/subNav/Perfume_bottle_on_dark_leather_202605111300.jpeg",
    },
    Attars: {
        title: "See All Attars",
        sidebarLinks: [
            "Attar Application Guide",
            "Premium Concentrates",
            "Alcohol-Free Blends",
            "Heritage Collection",
        ],
        links: [
            "Rose (Gulab)",
            "Pure Sandalwood",
            "White Musk",
            "Majmua & Blends",
        ],
        imgText: "Pure Concentrated Perfume Oils",
        imgSrc: "/images/subNav/Oil_and_Oud_swirling_vessel_202605111259.jpeg",
    },
    "Oud & Bakhoor": {
        title: "See All Oud & Incense",
        sidebarLinks: [
            "The Origins of Oud",
            "Aged Dehn al Oudh",
            "Bakhoor Rituals",
            "Premium Wood Chips",
        ],
        links: [
            "Oud Oils",
            "Oud Wood (Muattar)",
            "Bakhoor Tablets",
            "Oud Sprays",
        ],
        imgText: "Exotic Oud & Bakhoor",
        imgSrc: "/images/subNav/Make_same_image_different_angle_202605111301.jpeg",
    },
    Accessories: {
        title: "See All Accessories",
        sidebarLinks: [
            "Mabkhara (Burner) Guide",
            "Charcoal & Preparation",
            "Bottle Engraving",
            "Travel Essentials",
        ],
        links: [
            "Incense Burners",
            "Empty Crystal Bottles",
            "Charcoal & Tongs",
            "Travel Atomizers",
        ],
        imgText: "Fragrance Ritual Accessories",
        imgSrc: "/images/subNav/Chrysanthemum_and_Jasmine_petals…_202605111300.jpeg",
    },
};

export const NAV_CATEGORIES = Object.keys(SUB_NAV_DATA);
