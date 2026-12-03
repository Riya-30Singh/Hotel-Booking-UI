.page { background: var(--veil); color: var(--espresso); font-family: var(--font-body); }
.page h1, .page h2, .page h3 { font-family: var(--font-heading); font-weight: 600; line-height: 1.1; margin: 0; }
.page h2 { font-size: clamp(2rem, 4vw, 2.8rem); margin-bottom: var(--space-3); }
.page p { line-height: 1.7; color: var(--shadow); max-width: 62ch; margin: 0 0 var(--space-2); }
.wrap { max-width: 1120px; margin: 0 auto; padding: var(--space-6) var(--space-3); }

.hero {
  min-height: 70vh; display: flex; align-items: flex-end;
  background: linear-gradient(180deg, rgba(40,30,24,.45), rgba(40,30,24,.78)),
              url("/images/about-hero.jpg") center / cover no-repeat, var(--espresso);
}
.heroInner { max-width: 1120px; width: 100%; margin: 0 auto; padding: 140px var(--space-3) var(--space-5); color: var(--veil); }
.hero h1 { font-size: clamp(2.6rem, 7vw, 5rem); max-width: 14ch; margin-bottom: var(--space-2); color: var(--veil); }
.hero p { color: var(--ivory); font-size: 1.1rem; margin-bottom: var(--space-3); }

.primaryBtn, .ghostBtn {
  display: inline-flex; align-items: center; justify-content: center; height: 48px; padding: 0 28px;
  border-radius: var(--radius); font-weight: 500; text-decoration: none; transition: background .2s;
}
.primaryBtn { background: var(--espresso); color: var(--veil); border: 1px solid var(--espresso); }
.hero .primaryBtn { background: var(--veil); color: var(--espresso); border-color: var(--veil); }
.primaryBtn:hover { background: var(--shadow); border-color: var(--shadow); color: var(--veil); }
.ghostBtn { border: 1px solid var(--espresso); color: var(--espresso); }
.ghostBtn:hover { background: var(--oat); }
.primaryBtn:focus-visible, .ghostBtn:focus-visible { outline: 3px solid var(--oat); outline-offset: 3px; }

.story { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-5); align-items: center; }
.photoStack { position: relative; aspect-ratio: 4 / 5; }
.photoA, .photoB { position: absolute; border-radius: var(--radius); box-shadow: var(--shadow-soft); background-size: cover; background-position: center; }
.photoA { inset: 0 18% 14% 0; background-color: var(--oat); background-image: url("/images/about-lobby.jpg"); }
.photoB { inset: 40% 0 0 34%; background-color: var(--ivory); background-image: url("/images/about-room.jpg"); border: 6px solid var(--veil); }
.stats { display: flex; gap: var(--space-4); margin: var(--space-4) 0 0; padding-top: var(--space-3); border-top: 1px solid var(--oat); }
.stats dt { font-family: var(--font-heading); font-size: 2.6rem; font-weight: 600; line-height: 1; }
.stats dd { margin: 6px 0 0; font-size: .9rem; color: var(--shadow); }

.valuesBand { background: var(--ivory); }
.valuesGrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-3); margin-top: var(--space-4); }
.valueCard { background: var(--veil); border-radius: var(--radius); padding: var(--space-3); }
.valueCard h3 { font-size: 1.5rem; margin: var(--space-2) 0 var(--space-1); }
.valueCard p { margin: 0; font-size: .95rem; }
.iconBox { display: inline-grid; place-items: center; width: 44px; height: 44px; border-radius: var(--radius); background: var(--espresso); color: var(--veil); }

.promise { text-align: center; }
.promise blockquote { margin: 0 auto; max-width: 780px; }
.promise blockquote p { font-family: var(--font-heading); font-size: clamp(1.8rem, 4vw, 2.8rem); line-height: 1.25; color: var(--espresso); max-width: none; }
.promise footer { color: var(--shadow); font-size: .95rem; }

.teamSection { padding-top: 0; }
.team { list-style: none; margin: var(--space-3) 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-3); }
.team li { display: flex; flex-direction: column; gap: 4px; padding: var(--space-3); background: var(--ivory); border-radius: var(--radius); }
.team li span:last-child { color: var(--shadow); font-size: .95rem; }
.avatar { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: var(--oat); font-family: var(--font-heading); font-weight: 700; font-size: 1.2rem; margin-bottom: var(--space-1); }

.cta { background: var(--espresso); text-align: center; padding: var(--space-6) var(--space-3); }
.cta h2 { color: var(--veil); }
.cta p { color: var(--oat); margin: 0 auto var(--space-3); }
.ctaBtns { display: flex; gap: var(--space-2); justify-content: center; flex-wrap: wrap; }
.cta .primaryBtn { background: var(--veil); color: var(--espresso); border-color: var(--veil); }
.cta .primaryBtn:hover { background: var(--oat); border-color: var(--oat); color: var(--espresso); }
.cta .ghostBtn { color: var(--veil); border-color: var(--oat); }
.cta .ghostBtn:hover { background: rgba(246,242,235,.12); }

@media (max-width: 960px) {
  .valuesGrid { grid-template-columns: repeat(2, 1fr); }
  .story { grid-template-columns: 1fr; }
  .photoStack { max-width: 460px; }
}
@media (max-width: 600px) {
  .wrap { padding: var(--space-5) var(--space-2); }
  .valuesGrid, .team { grid-template-columns: 1fr; }
  .stats { gap: var(--space-3); }
}
@media (prefers-reduced-motion: reduce) { .primaryBtn, .ghostBtn { transition: none; } }
