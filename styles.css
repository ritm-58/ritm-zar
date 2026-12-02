:root {
  --cream: #f6f1e7;
  --paper: #fffdf9;
  --ink: #191720;
  --pink: #ff77bd;
  --pink-light: #ffc7e5;
  --yellow: #f9c835;
  --green: #009e73;
  --purple: #9d8bf4;
  --orange: #f46036;
  --blue: #2d7ff9;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-padding-top: 80px; scroll-behavior: smooth; }

body {
  background: var(--cream);
  color: var(--ink);
  font: 600 17px/1.55 'Nunito', system-ui, sans-serif;
  overflow-x: hidden;
}

h1, h2, h3 { font-family: 'Unbounded', sans-serif; line-height: 1.15; }
h2 { font-size: clamp(26px, 5vw, 42px); font-weight: 800; margin-bottom: 12px; }
h3 { font-size: 20px; font-weight: 800; margin-bottom: 8px; }

.w { max-width: 1120px; margin: 0 auto; padding: 0 20px; }

/* Шапка */
header {
  position: sticky; top: 0; z-index: 40;
  background: rgba(246, 241, 231, 0.9);
  backdrop-filter: blur(12px);
  border-bottom: 2px solid rgba(25, 23, 32, 0.1);
}
header .w { display: flex; align-items: center; justify-content: space-between; height: 70px; }
.logo { display: flex; align-items: center; gap: 8px; text-decoration: none; color: var(--ink); font: 800 22px 'Unbounded', sans-serif; }
nav { display: flex; gap: 18px; flex-wrap: wrap; }
nav a {
  text-decoration: none; color: var(--ink); font-weight: 800; font-size: 15px;
  padding: 6px 14px; border-radius: 99px; transition: 0.2s;
}
nav a:hover { background: var(--ink); color: var(--paper); }

/* Кнопки */
.btn {
  display: inline-block; border: 2px solid var(--ink); border-radius: 99px;
  padding: 14px 28px; font: 800 16px 'Nunito', sans-serif; text-decoration: none;
  cursor: pointer; transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s;
}
.btn:hover { transform: translateY(-3px); box-shadow: 0 8px 0 var(--ink); }
.btn-pink { background: var(--pink); color: var(--ink); }
.btn-yellow { background: var(--yellow); color: var(--ink); }
.btn-dark { background: var(--ink); color: var(--paper); }

/* Главный экран (Обложка в стиле брендбука) */
.hero {
  background: var(--ink); color: var(--paper);
  padding: 48px 0 60px; position: relative; overflow: hidden;
}
.hero-bubbles { position: absolute; inset: 0; pointer-events: none; opacity: 0.9; }
.hero-grid {
  position: relative; z-index: 2;
  display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 32px; align-items: center;
}
@media (max-width: 840px) { .hero-grid { grid-template-columns: 1fr; text-align: center; } }

.kicker {
  display: inline-block; background: var(--pink); color: var(--ink);
  font: 800 12px 'Unbounded', sans-serif; text-transform: uppercase;
  padding: 6px 16px; border-radius: 99px; margin-bottom: 16px;
}
.hero h1 { font-size: clamp(34px, 6.5vw, 62px); font-weight: 800; margin-bottom: 16px; }
.hero h1 span { color: var(--pink); }
.hero-lead { color: #d6d0e0; font-size: 19px; max-width: 560px; margin-bottom: 24px; }
@media (max-width: 840px) { .hero-lead { margin: 0 auto 24px; } }
.hero-btns { display: flex; gap: 12px; flex-wrap: wrap; }
@media (max-width: 840px) { .hero-btns { justify-content: center; } }

/* Карточка маскота на главной */
.mascot-card {
  background: var(--cream); color: var(--ink); border-radius: 32px; padding: 24px 20px;
  display: flex; flex-direction: column; align-items: center; text-align: center;
  border: 3px solid var(--pink); transform: rotate(2deg);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.4); cursor: pointer;
  transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.mascot-card:hover { transform: rotate(0deg) scale(1.03); }
.mascot-svg { width: 200px; height: 200px; animation: floatRitm 3.2s ease-in-out infinite; }
.bubble-reply {
  background: var(--yellow); border: 2px solid var(--ink); border-radius: 20px;
  padding: 10px 16px; font-weight: 800; font-size: 14px; margin-top: 10px;
}

/* Цветная бегущая строка */
.ticker {
  background: var(--green); color: #fff; border-top: 2px solid var(--ink); border-bottom: 2px solid var(--ink);
  padding: 12px 0; overflow: hidden; white-space: nowrap; font: 800 14px 'Unbounded', sans-serif;
}
.ticker-track { display: inline-block; animation: marquee 22s linear infinite; }
.ticker span { margin: 0 22px; }
.ticker b { color: var(--yellow); }

/* Секции и сетки */
section { padding: 72px 0; }
.sec-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-bottom: 28px; }
.grid-3 { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
.grid-4 { display: grid; gap: 18px; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); }

.card {
  background: var(--paper); border: 2px solid var(--ink); border-radius: 28px; padding: 26px;
  transition: transform 0.25s, box-shadow 0.25s;
}
.card:hover { transform: translateY(-5px); box-shadow: 0 8px 0 var(--ink); }

.c-pink { background: var(--pink); }
.c-green { background: var(--green); color: #fff; }
.c-purple { background: var(--purple); }
.c-yellow { background: var(--yellow); }
.c-orange { background: var(--orange); color: #fff; }

.num-pill {
  display: inline-block; background: var(--ink); color: var(--yellow);
  font: 800 14px 'Unbounded', sans-serif; padding: 5px 14px; border-radius: 99px; margin-bottom: 14px;
}

/* Интерактив: Выбери свой ритм (Эмоции маскота) */
.mood-card {
  background: var(--paper); border: 2px solid var(--ink); border-radius: 26px; padding: 18px;
  text-align: center; cursor: pointer; transition: 0.2s;
}
.mood-card:hover, .mood-card.active { background: var(--pink-light); transform: translateY(-4px); box-shadow: 0 6px 0 var(--ink); }
.mood-advice {
  margin-top: 22px; background: var(--ink); color: var(--paper); border-radius: 24px;
  padding: 20px 24px; font-size: 17px; display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
}

/* Афиша */
.chips { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 24px; }
.chip {
  background: var(--paper); color: var(--ink); border: 2px solid var(--ink);
  border-radius: 99px; padding: 8px 20px; font: 800 15px 'Nunito', sans-serif; cursor: pointer; transition: 0.2s;
}
.chip[aria-pressed=true] { background: var(--ink); color: var(--yellow); }
.ev.hidden { display: none; }
.tag { display: inline-block; border: 1.5px solid var(--ink); border-radius: 99px; padding: 3px 12px; font: 800 12px 'Nunito', sans-serif; margin-bottom: 10px; }

/* Форма брони */
.book-box { background: var(--purple); border: 3px solid var(--ink); border-radius: 34px; padding: 36px 30px; box-shadow: 0 10px 0 var(--ink); }
form { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); }
label { display: flex; flex-direction: column; font-weight: 800; font-size: 15px; gap: 6px; }
input, select, textarea {
  font: 600 16px 'Nunito', sans-serif; padding: 13px 16px; border-radius: 16px;
  border: 2px solid var(--ink); background: var(--paper); color: var(--ink);
}
.full { grid-column: 1 / -1; }
#out {
  display: none; white-space: pre-wrap; margin-top: 16px; background: var(--yellow);
  border: 2px solid var(--ink); border-radius: 18px; padding: 16px; font-weight: 800;
}

footer { background: var(--ink); color: var(--paper); padding: 44px 0; border-top: 3px solid var(--pink); }
.foot-flex { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }

/* Анимации */
.reveal { opacity: 0; transform: translateY(26px); transition: 0.6s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
@keyframes floatRitm { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-9px); } }
@keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
