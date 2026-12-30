import Link from 'next/link';
import { ReactNode } from 'react';
import styles from './AuthLayout.module.scss';

type AuthLayoutProps = {
  eyebrow?: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
};

const ACTIVITY_BARS = [
  { height: 22, highlighted: false },
  { height: 38, highlighted: false },
  { height: 30, highlighted: false },
  { height: 50, highlighted: false },
  { height: 42, highlighted: false },
  { height: 36, highlighted: false },
  { height: 62, highlighted: false },
  { height: 48, highlighted: false },
  { height: 68, highlighted: false },
  { height: 56, highlighted: false },
  { height: 78, highlighted: false },
  { height: 64, highlighted: false },
  { height: 78, highlighted: true },
  { height: 68, highlighted: true },
  { height: 84, highlighted: true },
  { height: 76, highlighted: true },
];

export function BrandMarkIcon() {
  return (
    <svg
      aria-hidden="true"
      className={styles.auth__brandIcon}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M12 4v16M4 12h16M6.34 6.34l11.32 11.32M17.66 6.34 6.34 17.66" />
    </svg>
  );
}

export function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.8 21.8 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.86 21.86 0 0 1-2.16 3.19M1 1l22 22" />
      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
    </svg>
  ) : (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function AuthLayout({
  eyebrow = 'WORKSPACE ACCESS',
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <div className={styles.auth}>
      <aside className={styles.auth__brandPanel} aria-label="SupportOps overview">
        <Link className={styles.auth__brand} href="/" aria-label="Support Ops home">
          <span className={styles.auth__brandMark}>
            <BrandMarkIcon />
          </span>
          <span className={styles.auth__brandText}>
            <strong>supportops</strong>
            <small>INTELLIGENCE PLATFORM</small>
          </span>
        </Link>

        <div className={styles.auth__hero}>
          <p className={styles.auth__heroEyebrow}>
            <span className={styles.auth__heroLine} aria-hidden="true" />
            SUPPORT OPERATIONS
          </p>
          <h2 className={styles.auth__heroTitle}>
            A clearer view of
            <br />
            your support work.
          </h2>
          <p className={styles.auth__heroSubtitle}>
            Track conversations, manage your knowledge base, and see how your
            copilot is performing.
          </p>

          <section
            className={styles.auth__preview}
            aria-label="Workspace at a glance"
          >
            <div className={styles.auth__previewHeader}>
              <span className={styles.auth__previewTitle}>
                Workspace at a glance
              </span>
              <span className={styles.auth__previewBadge}>OVERVIEW</span>
            </div>

            <div className={styles.auth__stats}>
              <div className={styles.auth__stat}>
                <span className={styles.auth__statLabel}>Questions today</span>
                <strong className={styles.auth__statValue}>128</strong>
              </div>
              <div className={styles.auth__stat}>
                <span className={styles.auth__statLabel}>
                  Answer confidence
                </span>
                <strong className={styles.auth__statValue}>94.2%</strong>
              </div>
            </div>

            <div className={styles.auth__chartSection}>
              <span className={styles.auth__chartLabel}>QUESTION ACTIVITY</span>
              <div className={styles.auth__chart} aria-hidden="true">
                {ACTIVITY_BARS.map((bar, index) => (
                  <span
                    className={`${styles.auth__bar} ${
                      bar.highlighted ? styles['auth__bar--highlighted'] : ''
                    }`}
                    key={index}
                    style={{ height: `${bar.height}%` }}
                  />
                ))}
              </div>
            </div>
          </section>
        </div>

        <p className={styles.auth__brandFooter}>
          SupportOps Intelligence Platform
        </p>
      </aside>

      <section className={styles.auth__formPanel}>
        <div className={`c-card ${styles.auth__card}`}>
          <span className={styles.auth__badge}>{eyebrow}</span>
          <h1 className={styles.auth__title}>{title}</h1>
          <p className={styles.auth__subtitle}>{subtitle}</p>
          {children}
          <div className={styles.auth__footer}>{footer}</div>
        </div>
      </section>
    </div>
  );
}

export default AuthLayout;
