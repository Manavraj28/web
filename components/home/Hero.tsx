"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./Hero.module.css";
import Link from "next/link";

export default function Hero() {
    const heroRef = useRef(null);
    const textRef = useRef(null);
    const videoRef = useRef(null);
    const buttonsRef = useRef(null);
    const dish1Ref = useRef(null);
    const dish2Ref = useRef(null);
    const dish3Ref = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // Video entrance
            tl.fromTo(
                videoRef.current,
                { opacity: 0 },
                { opacity: 0.2, duration: 1.5, ease: "power2.out" }
            );

            // Dishes entrance (staggered from left)
            tl.fromTo(
                [dish2Ref.current, dish3Ref.current],
                { x: -200, opacity: 0, rotate: -30 },
                { x: 0, opacity: 1, rotate: (i) => [23, -10][i], duration: 1.2, ease: "back.out(1.4)", stagger: 0.15 },
                "-=1.2"
            );

            // Text entrance
            tl.fromTo(
                textRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
                "-=0.8"
            );

            // Buttons entrance
            tl.fromTo(
                buttonsRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, ease: "back.out(1.7)" },
                "-=0.6"
            );
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className={styles.hero} ref={heroRef}>
            {/* Fire Texture Video Overlay */}
            <div className={styles.videoContainer}>
                <video
                    ref={videoRef}
                    className={styles.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                >
                    <source src="/videos/fire-texture.mp4" type="video/mp4" />
                </video>
            </div>

            {/* Gradient Overlay */}
            <div className={styles.overlay}></div>

            {/* Dish Images - Left Side Stack */}
            <div className={styles.dishContainer}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    ref={dish2Ref}
                    src="/images/Hero/Ramen.png"
                    alt="Ramen"
                    className={`${styles.dish} ${styles.dish2}`}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    ref={dish3Ref}
                    src="/images/Hero/Dimsum.png"
                    alt="Dim Sum"
                    className={`${styles.dish} ${styles.dish3}`}
                />
            </div>

            {/* Content */}
            <div className={styles.content}>
                <div ref={textRef} className={styles.textContent}>
                    <p className={styles.eyebrow}>The</p>
                    <h1 className={styles.title}>Spicy Affair</h1>
                    <p className={styles.tagline}>Love at First Bite</p>
                    <p className={styles.description}>
                        Bold Korean street food. Made for spice lovers.
                    </p>
                </div>

                <div className={styles.actions} ref={buttonsRef}>
                    <Link href="/menu" className={`${styles.btn} ${styles.btnPrimary}`}>
                        Order Now
                    </Link>
                    <a
                        href="https://wa.link/y7x4c1"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${styles.btn} ${styles.btnSecondary}`}
                    >
                        View Full Menu
                    </a>
                </div>
            </div>
        </section>
    );
}
