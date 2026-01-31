"use client";

import { useState, useEffect } from 'react';
import styles from './Header.module.css';
import Link from 'next/link';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Check if scrolled past hero section (approximately 100vh)
            const heroHeight = window.innerHeight;
            setIsScrolled(window.scrollY > heroHeight * 0.8);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check initial state

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <div className={styles.logo}>
                    <Link href="/">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/images/Logo.png" alt="The Spicy Affair" className={styles.logoImg} />
                    </Link>
                </div>
                <nav className={styles.nav}>
                    <Link href="/" className={styles.link}>Home</Link>
                    <Link href="/menu" className={styles.link}>Menu</Link>
                    <Link href="/bulk-orders" className={styles.link}>Bulk Orders</Link>
                    <Link href="/contact" className={styles.link}>Contact</Link>
                </nav>
                <div className={styles.cta}>
                    <a href="https://wa.link/y7x4c1" target="_blank" rel="noopener noreferrer" className={styles.orderBtn}>
                        Order Now
                    </a>
                </div>
            </div>
        </header>
    );
}
