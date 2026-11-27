import styles from "./WebsiteCredit.module.css";

export default function WebsiteCredit() {
  return (
    <a
      className={styles.credit}
      href="https://www.safaridigital.co.tz/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Website by Safari Digital"
    >
      <span className={styles.label}>Website by</span>
      <img
        className={styles.icon}
        src="/images/safari-digital-elephant.svg"
        width="23"
        height="18"
        alt=""
        aria-hidden="true"
      />
    </a>
  );
}
