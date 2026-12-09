import type { Metadata } from "next";
import styles from "./maintenance.module.scss";

export const metadata: Metadata = {
  title: "Bluedraft | Under Maintenance",
  robots: { index: false, follow: false },
};

export default function Maintenance() {
  return (
    <main className={styles.maintenance}>
      <div className={styles.maintenance__card}>
        <img
          src="/bd_name_logo_white.png"
          alt="Bluedraft logo"
          className={styles.maintenance__logo}
        />
        <h1 className={styles.maintenance__title}>
          We&apos;ll be back shortly
        </h1>
        <p className={styles.maintenance__text}>
          Our website is currently undergoing scheduled maintenance to serve
          you better. Thank you for your patience.
        </p>
      </div>
    </main>
  );
}
