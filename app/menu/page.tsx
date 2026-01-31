"use client";

import styles from "./page.module.css";
import gsap from "gsap";
import { useEffect, useRef } from "react";

const menuData = [
    {
        category: "Dim Sum",
        description: "Steamed Korean dumplings. Choose your filling.",
        items: [
            { name: "Veg Crystal", price: "250" },
            { name: "Edamame Truffle", price: "320" },
            { name: "Chicken Sui Mui", price: "280" },
            { name: "Prawn Har Gao", price: "350" },
        ],
    },
    {
        category: "Bao",
        description: "Soft Korean buns with bold fillings.",
        items: [
            { name: "Crispy Tofu Bao", price: "280" },
            { name: "Spicy Chicken Bao", price: "320" },
            { name: "Pork Belly Bao", price: "380" },
        ],
    },
    {
        category: "Korean Corn Dogs",
        description: "Crispy, loaded, and different from regular corn dogs.",
        items: [
            { name: "Classic Cheese", price: "250" },
            { name: "Potato Mozzarella", price: "280" },
            { name: "Spicy Ramen Dog", price: "300" },
        ],
    },
    {
        category: "Ramen",
        description: "Korean-style ramen bowls. Hot, hearty, and spicy.",
        items: [
            { name: "Veg Kimchi Ramen", price: "350" },
            { name: "Chicken Katsu Ramen", price: "450" },
            { name: "Seafood Ramen", price: "550" },
        ],
    },
];

export default function MenuPage() {
    const containerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".menu-category", {
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out",
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div className={styles.page} ref={containerRef}>
            <div className={styles.hero}>
                <h1 className={styles.title}>Our Menu</h1>
                <p className={styles.subtitle}>
                    Everything made fresh. Prices include all taxes. Ask us about spice levels.
                </p>
            </div>

            <div className={styles.container}>
                {menuData.map((section, index) => (
                    <div key={index} className={`${styles.categorySection} menu-category`}>
                        <div className={styles.categoryHeader}>
                            <h2 className={styles.categoryTitle}>{section.category}</h2>
                            <p className={styles.categoryDesc}>{section.description}</p>
                        </div>
                        <div className={styles.itemsGrid}>
                            {section.items.map((item, idx) => (
                                <div key={idx} className={styles.item}>
                                    <span className={styles.itemName}>{item.name}</span>
                                    <span className={styles.dots}></span>
                                    <span className={styles.itemPrice}>₹{item.price}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                <div className={styles.footer}>
                    <p>Spice levels can be adjusted. Let us know when you order.</p>
                    <div className={styles.ctaWrapper}>
                        <span className={styles.ctaText}>Ordering for a group?</span>
                        <a href="https://wa.link/y7x4c1" target="_blank" className={styles.ctaBtn}>WhatsApp us for bulk pricing</a>
                    </div>
                </div>
            </div>
        </div>
    );
}
