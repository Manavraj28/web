"use client";

import styles from "./Location.module.css";

export default function Location() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.info}>
                    <h2 className={styles.title}>Find Us</h2>
                    <p className={styles.address}>
                        <strong>FRIZBee</strong>
                        <br />
                        Opp. Tea Post, near Hotel Taj Skyline
                        <br />
                        Bodakdev, Ahmedabad, Gujarat 380059
                        <br /><br />
                        <strong>Hours:</strong> 5:30 PM - 1:00 AM (Daily)
                        <br />
                        <strong>Phone:</strong> +91 97559 90600, +91 94795 65500
                    </p>
                    <div className={styles.actions}>
                        <a
                            href="https://www.google.com/maps"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.mapBtn}
                        >
                            Get Directions
                        </a>
                    </div>
                </div>
                <div className={styles.mapWrapper}>
                    {/* Embedding the iframe map directly as requested */}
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
        </section>
    );
}
