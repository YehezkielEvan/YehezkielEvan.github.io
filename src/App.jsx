import { useEffect, useRef, useState } from "react";
import { profile, content } from "./data.js";
import Streamlines from "./Streamlines.jsx";
import Works from "./Works.jsx";
import Drum from "./Drum.jsx";

const readLang = () => {
  try { return localStorage.getItem("lang") === "en" ? "en" : "id"; } catch { return "id"; }
};

export default function App() {
  const [lang, setLang] = useState(readLang);
  const [tab, setTab] = useState("experience");
  const pillar = useRef(null);
  const t = content[lang];
  const ui = t.ui;

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch { /* penyimpanan diblokir */ }
  }, [lang]);

  const journey = tab === "experience"
    ? t.experience.map((e) => ({ ...e, text: e.points.join(" ") }))
    : t.org.map((o) => ({ ...o, text: o.point }));

  return (
    <>
      <header className="top">
        <a className="brand" href="#home">{profile.shortName}</a>
        <nav>
          {["about", "work", "experience", "contact"].map((k) => <a key={k} href={`#${k}`}>{t.nav[k]}</a>)}
        </nav>
        <div className="lang" role="group" aria-label="Language">
          {["id", "en"].map((l) => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <Streamlines targetRef={pillar} />
          <div className="wrap hero-grid">
            <div className="hero-text">
              <p className="hello">{ui.hello}</p>
              <h1>Yehezkiel Evan <span>Tanditiansah</span></h1>
              <p className="tagline">{ui.tagline}</p>
              <p className="role">{t.role}</p>
              <div className="actions">
                <a className="btn primary" href="#work">{ui.seeWork}</a>
                <a className="btn" href="#contact">{ui.contact}</a>
              </div>
            </div>
            <div className="portrait" ref={pillar}>
              <img src={profile.photo} alt={profile.name} />
            </div>
          </div>
        </section>

        <section id="about" className="wrap about">
          <div>
            <h2>{ui.aboutTitle}</h2>
            <p className="big">{t.summary}</p>
          </div>
          <ul className="focus">
            {ui.focus.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ul>
        </section>

        <Works lang={lang} ui={ui} />

        <section id="experience" className="wrap">
          <div className="head">
            <h2>{t.nav.experience}</h2>
            <div className="filters">
              <button aria-pressed={tab === "experience"} onClick={() => setTab("experience")}>{t.expTitle}</button>
              <button aria-pressed={tab === "org"} onClick={() => setTab("org")}>{t.orgTitle}</button>
            </div>
          </div>
          <ol className="timeline">
            {journey.map((e) => (
              <li key={tab + e.role + e.org}>
                <p className="date">{e.date}</p>
                <div><h3>{e.role}</h3><p className="org">{e.org}</p><p>{e.text}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section id="education" className="wrap edu">
          <div className="panel">
            <h2>{t.eduTitle}</h2>
            <h3>{t.education.degree}</h3>
            <p className="org">{t.education.school}</p>
            <p className="date">{t.education.date}</p>
            <p>{t.education.note}</p>
            <h4 className="course-label">{t.education.courseLabel}</h4>
            <div className="course-groups">
              {(t.education.courseGroups || []).map(([title, items]) => (
                <div key={title}><h4>{title}</h4><ul className="chips">{items.map((c) => <li key={c}>{c}</li>)}</ul></div>
              ))}
            </div>
          </div>
          <div className="panel">
            <h2>{t.skillsTitle}</h2>
            {t.skills.map(([title, items]) => (
              <div key={title}><h4>{title}</h4><ul className="chips">{items.map((i) => <li key={i}>{i}</li>)}</ul></div>
            ))}
          </div>
        </section>

        <Drum lang={lang} />
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <p className="links">
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          </p>
          <p className="copy">© {new Date().getFullYear()} {profile.name}. {t.place}.</p>
        </div>
      </footer>
    </>
  );
}
