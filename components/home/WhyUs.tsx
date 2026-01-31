"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./WhyUs.module.css";

gsap.registerPlugin(ScrollTrigger);

export default function WhyUs() {
    const sectionRef = useRef(null);
    const itemsRef = useRef<any[]>([]);
    itemsRef.current = [];

    const addToRefs = (el: any) => {
        if (el && !itemsRef.current.includes(el)) {
            itemsRef.current.push(el);
        }
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                itemsRef.current,
                { x: -50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const points = [
        { title: "Authentic Korean recipes", desc: "Made for Indian spice tolerance." },
        { title: "We don't hold back on flavor", desc: "If you want it spicy, we deliver." },
        { title: "Fresh ingredients", desc: "Quick service. No shortcuts." },
    ];

    return (
        <section className={styles.section} ref={sectionRef}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <h2 className={styles.title}>Why The Spicy Affair</h2>
                    <div className={styles.list}>
                        {points.map((point, i) => (
                            <div key={i} className={styles.item} ref={addToRefs}>
                                <span className={styles.number}>0{i + 1}</span>
                                <div className={styles.text}>
                                    <h3 className={styles.itemTitle}>{point.title}</h3>
                                    <p className={styles.itemDesc}>{point.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
