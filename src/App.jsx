import { useEffect, useRef, useState } from "react";
import { profile, content } from "./data.js";
import Streamlines from "./Streamlines.jsx";
import Works from "./Works.jsx";
import Award from "./Award.jsx";
import Kkn from "./Kkn.jsx";
import Lab from "./Lab.jsx";
import Himasda from "./Himasda.jsx";
import Pmk from "./Pmk.jsx";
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
          {["about", "work", "drum", "experience", "contact"].map((k) => <a key={k} href={`#${k}`}>{t.nav[k]}</a>)}
        </nav>
        <div className="lang" role="group" aria-label="Language">
          {["id", "en"].map((l) => <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
        </div>
      </header>

      <main>
        <div className="depth" aria-hidden="true" />
        <section id="home" className="hero">
          <Streamlines targetRef={pillar} />
          <div className="hero-fade" aria-hidden="true" />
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
          </div>
          <div className="portrait" ref={pillar}>
            <img src={profile.photo} alt={profile.name} />
          </div>
        </section>

        <section id="about" className="wrap about">
          <h2>{ui.aboutTitle}</h2>
          <p className="big">{t.summary}</p>
          <Award lang={lang} />
        </section>

        <Works lang={lang} ui={ui} />

        <Kkn lang={lang} />

        <Lab lang={lang} />

        <Himasda lang={lang} />

        <Pmk lang={lang} />

        <Drum lang={lang} />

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
          <div>
            <h2>{t.eduTitle}</h2>
            <h3>{t.education.degree}</h3>
            <p className="org">{t.education.school}</p>
            <p className="date">{t.education.date}</p>
            <p>{t.education.note}</p>
            <h4 className="course-label">{t.education.courseLabel}</h4>
            {(t.education.courseGroups || []).map(([title, items]) => (
              <details key={title}><summary>{title}</summary><p>{items.join(", ")}</p></details>
            ))}
          </div>
          <div>
            <h2>{t.skillsTitle}</h2>
            {t.skills.map(([title, items]) => (
              <details key={title} open={title === t.skills[1][0]}><summary>{title}</summary><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></details>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="sea" aria-hidden="true"><i /><i /><i /></div>
        <div className="wrap">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <ul className="reach">
            {[
              ["Email", profile.email, `mailto:${profile.email}`],
              ["WhatsApp", profile.phone, `https://wa.me/${profile.whatsapp}`],
              ["Instagram", `@${profile.instagram}`, `https://www.instagram.com/${profile.instagram}/`],
            ].map(([label, value, href]) => (
              <li key={label}>
                <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}><span>{label}</span><strong>{value}</strong></a>
              </li>
            ))}
          </ul>
          <p className="links">
            <a href={`mailto:${profile.campusEmail}`}>{t.campus}</a>
            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
          </p>
          <p className="copy">© {new Date().getFullYear()} {profile.name}. {t.place}.</p>
        </div>
      </footer>
    </>
  );
}
