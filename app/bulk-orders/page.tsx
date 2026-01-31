import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Bulk Orders & Party Catering | Korean Food Ahmedabad",
    description: "Order Korean street food in bulk for events, offices, and parties in Ahmedabad. Fresh Korean bao, ramen, dim sum for groups of 20+. Call now.",
};

import styles from "./page.module.css";

export default function BulkOrdersPage() {
    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.container}>
                    <h1 className={styles.title}>Bulk & Party Orders</h1>
                    <p className={styles.subtitle}>
                        Feeding a crowd? We handle bulk orders for events, offices, and parties.
                        <br />
                        Fresh Korean street food. Packaged right. Delivered on time.
                    </p>
                    <div className={styles.actions}>
                        <a href="https://wa.link/y7x4c1" target="_blank" className={styles.btnPrimary}>WhatsApp Us</a>
                        <a href="tel:+919755990600" className={styles.btnSecondary}>Call Us</a>
                    </div>
                </div>
            </section>

            <section className={styles.contentSection}>
                <div className={styles.container}>
                    <div className={styles.gridTwo}>
                        <div className={styles.infoBlock}>
                            <h2>Who Orders From Us</h2>
                            <ul>
                                <li>Corporate offices planning team lunches</li>
                                <li>Event organizers hosting parties</li>
                                <li>College groups and student events</li>
                                <li>Anyone feeding 20+ people</li>
                            </ul>
                        </div>
                        <div className={styles.infoBlock}>
                            <h2>Why Choose Us</h2>
                            <ul>
                                <li>Fresh food prepared on order. No shortcuts.</li>
                                <li>Bold Korean flavors that deliver.</li>
                                <li>Flexible packaging for events.</li>
                                <li>Direct contact with owner.</li>
                            </ul>
                        </div>
                    </div>

                    <div className={styles.detailsBox}>
                        <h3>Order Details</h3>
                        <div className={styles.detailsGrid}>
                            <div className={styles.detailItem}>
                                <h4>Minimum Order</h4>
                                <p>20 Servings</p>
                            </div>
                            <div className={styles.detailItem}>
                                <h4>Advance Notice</h4>
                                <p>24-48 Hours</p>
                            </div>
                            <div className={styles.detailItem}>
                                <h4>Delivery</h4>
                                <p>Available within Ahmedabad</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
