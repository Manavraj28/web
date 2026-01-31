import styles from "./BulkCTA.module.css";

export default function BulkCTA() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Bulk & Party Orders</h2>
                <p className={styles.text}>
                    Feeding a crowd? Order Korean street food in bulk for your next event.
                    <br />
                    Fresh food. Packaged right. Delivered on time.
                </p>
                <div className={styles.actions}>
                    <a href="https://wa.link/y7x4c1" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
                        ORDER VIA WHATSAPP
                    </a>
                    <a href="tel:+910000000000" className={styles.btnSecondary}>
                        CALL US
                    </a>
                </div>
            </div>
        </section>
    );
}
