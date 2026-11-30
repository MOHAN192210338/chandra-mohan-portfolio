
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html { scroll-behavior: smooth; }

:root {
  --bg: #090d16;
  --panel: #111927;
  --blue: #3995ff;
  --white: #f5f7fb;
  --muted: #9ba8ba;
  --border: #253247;
}

body {
  font-family: 'Inter', sans-serif;
  background: var(--bg);
  color: var(--white);
  line-height: 1.7;
}

a { text-decoration: none; }

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 9%;
  background: rgba(9,13,22,.95);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo {
  font-size: 27px;
  font-weight: 800;
  color: white;
}

.logo span { color: var(--blue); }

.nav-links {
  display: flex;
  list-style: none;
  gap: 27px;
}

.nav-links a {
  color: var(--muted);
  font-size: 13px;
  transition: .3s;
}

.nav-links a:hover { color: var(--blue); }

.menu-toggle {
  display: none;
  background: none;
  border: 0;
  color: white;
  font-size: 25px;
  cursor: pointer;
}

.hero {
  min-height: 85vh;
  padding: 90px 10%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
  background: radial-gradient(circle at 80% 30%,#142b4a,transparent 45%);
}

.hero-content { max-width: 680px; }

.eyebrow {
  color: var(--blue);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 3px;
  margin-bottom: 14px;
}

.hero h1 {
  font-size: clamp(40px,6vw,68px);
  line-height: 1.15;
  margin-bottom: 20px;
}

.hero h1 span { color: var(--blue); }

.hero h2 {
  font-size: 19px;
  color: #d4deed;
  margin-bottom: 17px;
}

.description {
  color: var(--muted);
  max-width: 600px;
}

.hero-image img {
  width: 300px;
  height: 360px;
  object-fit: cover;
  border-radius: 20px;
  border: 2px solid var(--blue);
  box-shadow: 0 0 45px rgba(57,149,255,.15);
}

.hero-buttons {
  display: flex;
  gap: 15px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.btn {
  display: inline-block;
  padding: 12px 22px;
  border-radius: 7px;
  font-weight: 600;
  font-size: 14px;
  transition: .3s;
}

.btn:hover { transform: translateY(-4px); }

.primary {
  background: var(--blue);
  color: white;
}

.outline {
  border: 1px solid var(--blue);
  color: white;
}

.section {
  padding: 85px 10%;
  scroll-margin-top: 75px;
}

.section-heading {
  font-size: 35px;
  margin-bottom: 30px;
}

.about-card, .card {
  background: var(--panel);
  border: 1px solid var(--border);
  padding: 28px;
  border-radius: 13px;
  transition: .3s;
}

.about-card p { margin-bottom: 15px; }

.cards {
  display: grid;
  grid-template-columns: repeat(2,1fr);
  gap: 22px;
}

.card:hover {
  transform: translateY(-5px);
  border-color: var(--blue);
}

.card h3 { margin: 12px 0; }

.card p { color: var(--muted); }

.date, .project-tag {
  color: var(--blue);
  font-size: 12px;
  font-weight: 700;
}

.card h4 { color: var(--muted); margin-bottom: 12px; }

.skills-grid {
  display: grid;
  grid-template-columns: repeat(4,1fr);
  gap: 15px;
}

.skill {
  padding: 17px 10px;
  text-align: center;
  border: 1px solid #294b70;
  border-radius: 8px;
  background: #142239;
  color: #c3ddff;
  font-size: 13px;
}

.project-number {
  font-size: 13px;
  color: var(--blue);
}

.center { justify-content: center; }

.contact { text-align: center; }

footer {
  text-align: center;
  padding: 25px;
  color: var(--muted);
  border-top: 1px solid var(--border);
  font-size: 13px;
}

.reveal {
  opacity: 0;
  transform: translateY(25px);
  transition: opacity .7s ease, transform .7s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

@media(max-width:850px) {
  .hero { flex-direction: column-reverse; text-align: center; }
  .hero-buttons { justify-content: center; }
  .hero-image img { width: 230px; height: 270px; }
  .cards { grid-template-columns: 1fr; }
  .skills-grid { grid-template-columns: repeat(2,1fr); }
}

@media(max-width:650px) {
  .navbar { padding: 17px 6%; }
  .menu-toggle { display: block; }
  .nav-links {
    display: none;
    position: absolute;
    top: 68px;
    left: 0;
    width: 100%;
    background: #111927;
    flex-direction: column;
    padding: 22px 7%;
  }
  .nav-links.active { display: flex; }
  .hero { padding: 65px 6%; }
  .section { padding: 65px 6%; }
  .section-heading { font-size: 29px; }
}
