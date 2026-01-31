"use client";

import Link from "next/link";
import styles from "./MenuPreview.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
    { category: "Dim Sum", items: ["Veg Crystal", "Chicken Sui Mui"], price: "₹250+" },
    { category: "Bao", items: ["Tofu Bao", "Spicy Chicken Bao"], price: "₹300+" },
    { category: "Ramen", items: ["Kimchi Ramen", "Shin Ramyun"], price: "₹450+" },
    { category: "Korean Buns", items: ["Cream Cheese Bun", "Coffee Bun"], price: "₹200+" },
];

export default function MenuPreview() {
    const scrollRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Horizontal scroll effect or simple fade in
            gsap.from(".menu-card", {
                y: 30,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: scrollRef.current,
                    start: "top 75%",
                },
            });
        }, scrollRef);
        return () => ctx.revert();
    }, []);

    return (
        <section className={styles.section} ref={scrollRef}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Our Menu</h2>
                    <p className={styles.subtitle}>
                        Dim sum, bao, ramen, corn dogs, and more. Everything made fresh.
                    </p>
                </div>

                <div className={styles.grid}>
                    {menuItems.map((item, index) => (
                        <div key={index} className={`${styles.card} menu-card`}>
                            <h3 className={styles.category}>{item.category}</h3>
                            <ul className={styles.itemList}>
                                {item.items.map((food, i) => (
                                    <li key={i}>{food}</li>
                                ))}
                            </ul>
                            <div className={styles.price}>{item.price}</div>
                        </div>
                    ))}
                </div>

                <div className={styles.ctaWrapper}>
                    <Link href="/menu" className={styles.cta}>
                        View Complete Menu
                    </Link>
                </div>
            </div>
        </section>
    );
}
