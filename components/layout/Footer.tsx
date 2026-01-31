import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.brand}>
                    <h3 className={styles.logo}>THE SPICY AFFAIR</h3>
                    <p className={styles.desc}>
                        Bold Korean street food in Ahmedabad. Serving spicy ramen, bao, dim sum, and more.
                    </p>
                </div>

                <div className={styles.links}>
                    <div className={styles.col}>
                        <h4>Menu</h4>
                        <ul>
                            <li><Link href="/menu">Full Menu</Link></li>
                            <li><Link href="/bulk-orders">Bulk Orders</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>
                    <div className={styles.col}>
                        <h4>Contact</h4>
                        <ul>
                            <li><a href="https://wa.link/y7x4c1">WhatsApp</a></li>
                            <li><a href="https://www.instagram.com/the_spicyy_affair?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                            <li><a href="tel:+919755990600">Call Us</a></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={styles.bottom}>
                <p>&copy; {new Date().getFullYear()} The Spicy Affair. All rights reserved.</p>
                <p className={styles.seo}>Korean Food Ahmedabad | Korean Street Food</p>
            </div>
        </footer>
    );
}
