import "../styles/variables.css";
import { Link } from "react-router-dom";
import { HeartHandshake, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { hotel, values, stats, team } from "../data/mockSiteInfo";
import styles from "./About.module.css";

const icons = { HeartHandshake, Leaf, ShieldCheck, Sparkles };

export default function About() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <h1>A quiet place to arrive, and a hard place to leave</h1>
          <p>{hotel.name} is a small hotel built around slow mornings, good food and people who remember your name.</p>
          <Link to="/hotels" className={styles.primaryBtn}>Explore stays</Link>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.story}`}>
        <div className={styles.photoStack} aria-hidden="true">
          <div className={styles.photoA} />
          <div className={styles.photoB} />
        </div>
        <div className={styles.storyText}>
          <h2>Our story</h2>
          <p>We opened with one idea: a hotel should feel like the best version of coming home. Twelve years on, that still guides how we design rooms, train our team and plan every stay.</p>
          <p>From the first call to the last coffee at the front desk, we keep things simple, warm and unhurried.</p>
          <dl className={styles.stats}>
            {stats.map((s) => (
              <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.valuesBand}>
        <div className={styles.wrap}>
          <h2>What we promise every guest</h2>
          <div className={styles.valuesGrid}>
            {values.map((v) => {
              const Icon = icons[v.icon];
              return (
                <article key={v.title} className={styles.valueCard}>
                  <span className={styles.iconBox}><Icon size={22} aria-hidden="true" /></span>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`${styles.wrap} ${styles.promise}`}>
        <blockquote>
          <p>If something isn't right, tell us and we'll fix it before you finish your tea.</p>
          <footer>Our hospitality promise</footer>
        </blockquote>
      </section>

      <section className={`${styles.wrap} ${styles.teamSection}`}>
        <h2>The people behind your stay</h2>
        <ul className={styles.team}>
          {team.map((m) => (
            <li key={m.name}>
              <span className={styles.avatar} aria-hidden="true">{m.name.split(" ").map((n) => n[0]).join("")}</span>
              <strong>{m.name}</strong>
              <span>{m.role}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.cta}>
        <h2>Ready when you are</h2>
        <p>Questions before you book? We reply within one working day.</p>
        <div className={styles.ctaBtns}>
          <Link to="/hotels" className={styles.primaryBtn}>Book your stay</Link>
          <Link to="/contact" className={styles.ghostBtn}>Contact us</Link>
        </div>
      </section>
    </main>
  );
}
