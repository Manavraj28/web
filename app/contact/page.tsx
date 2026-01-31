import type { Metadata } from 'next';
import Location from '@/components/home/Location';
import styles from './page.module.css';

export const metadata: Metadata = {
    title: "Contact & Location | The Spicy Affair Ahmedabad",
    description: "Contact The Spicy Affair for Korean street food in Ahmedabad. Walk-ins, takeaway, and bulk orders available.",
};

export default function ContactPage() {
    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.container}>
                    <h1 className={styles.title}>Contact & Location</h1>
                    <p className={styles.subtitle}>
                        Visit us in Ahmedabad for fresh Korean street food.
                        <br />
                        Walk-ins welcome. Takeaway available.
                    </p>
                </div>
            </section>

            <section className={styles.content}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        <div className={styles.info}>
                            <div className={styles.infoItem}>
                                <h3>Get In Touch</h3>
                                <p>Phone: +91 97559 90600</p>
                                <p>Phone: +91 94795 65500</p>
                                <div className={styles.btnWrapper}>
                                    <a href="https://wa.link/y7x4c1" target="_blank" className={styles.btn}>WhatsApp Us</a>
                                </div>
                            </div>

                            <div className={styles.infoItem}>
                                <h3>Visit Us</h3>
                                <p>
                                    FRIZBee<br />
                                    Opp. Tea Post, near Hotel Taj Skyline<br />
                                    Bodakdev, Ahmedabad, Gujarat 380059
                                </p>
                                <p style={{ marginTop: '1rem', fontStyle: 'italic', color: 'var(--color-grey)' }}>
                                    Located in public food zone. Easy access for walk-ins.
                                </p>
                            </div>

                            <div className={styles.infoItem}>
                                <h3>Hours</h3>
                                <p>Mon - Sun: 5:30 PM - 1:00 AM</p>
                            </div>
                        </div>

                        <div className={styles.mapContainer}>
                            {/* Reusing the correct map embed from Location component logic */}
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.415277606027!2d72.48182467555989!3d23.04523201548176!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9ba58bafd4fd%3A0x3195d5634ade20c2!2sFRIZBee!5e0!3m2!1sen!2sin!4v1769835489923!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
