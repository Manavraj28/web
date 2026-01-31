"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./WhatWeServe.module.css";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const categories = [
    { name: "Dim Sum", image: "/images/Dish Images/Dimsum.png" },
    { name: "Bao", image: "/images/Dish Images/Bao.jpg" },
    { name: "Korean Corn Dogs", image: "/images/Dish Images/Corndog.jpg" },
    { name: "Ramen", image: "/images/Dish Images/Ramen.jpg" },
    { name: "Korean Buns", image: "/images/Dish Images/Korean Bun.jpg" },
];

export default function WhatWeServe() {
    const sectionRef = useRef(null);
    const cardRefs = useRef<any[]>([]);
    cardRefs.current = [];

    const addToRefs = (el: any) => {
        if (el && !cardRefs.current.includes(el)) {
            cardRefs.current.push(el);
        }
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered fade-up animation for cards
            gsap.fromTo(
                cardRefs.current,
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className={styles.section} ref={sectionRef}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>What We Serve</h2>
                    <p className={styles.intro}>
                        Korean street food with bold flavors and serious spice. Fast, honest, and made fresh.
                    </p>
                </div>

                <div className={styles.grid}>
                    {categories.map((cat, index) => (
                        <div key={index} className={styles.card} ref={addToRefs}>
                            <div className={styles.imageWrapper}>
                                {/* Using placeholder colors if images fail, but structure supports standard img */}
                                {/* Using simple img tag for direct asset usage without Next.js Image optimization complexity for local files in this fast turn */}
                                <div
                                    className={styles.image}
                                    style={{ backgroundImage: `url('${cat.image}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                                />
                            </div>
                            <h3 className={styles.categoryName}>{cat.name}</h3>
                        </div>
                    ))}
                </div>

                <div className={styles.footer}>
                    <Link href="/menu" className={styles.cta}>
                        See Full Menu
                    </Link>
                </div>
            </div>
        </section>
    );
}
