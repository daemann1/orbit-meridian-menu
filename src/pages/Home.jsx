import { Link } from "react-router-dom";
import site from "../data/site.json";
import Header from "../components/Header.jsx";
import Img from "../components/Img.jsx";
import { ArrowRight, Martini, Utensils } from "../components/Icons.jsx";
import { SectionHeader } from "../components/MenuParts.jsx";

const h = site.home;
const empty = site.emptyText;

export default function Home() {
  const c = site.contact;
  const f = site.findUs;
  return (
    <div className="page home">
      <div className="home-bg" aria-hidden="true"><Img src={site.images.background} /></div>
      <div className="page-inner">
        <Header bordered={false} />

        <section className="hero">
          <p className="kicker">{h.kicker}</p>
          <h1>{h.title}</h1>
          <p className="script">{h.script}</p>
          <span className="gold-bar" />
        </section>

        <section className="cta">
          <p className="tagline">{h.tagline}</p>
          <Link to="/food" className="btn btn-gold"><Utensils /><span>{h.foodButton}</span><ArrowRight /></Link>
          <Link to="/drinks" className="btn btn-black"><Martini /><span>{h.drinksButton}</span><span className="gold-arrow"><ArrowRight /></span></Link>
        </section>

        <section className="hero-art" aria-hidden="true">
          <div className="art">
            <div className="plate"><Img src={site.images.heroPlate} /></div>
            <div className="drink"><Img src={site.images.heroDrink} /></div>
          </div>
          <p className="strip">
            <span>{h.strip[0]}</span><i /><span>{h.strip[1]}</span><i /><span>{h.strip[2]}</span>
          </p>
        </section>

        <section className="card-black">
          <div className="card-lines">
            {h.cardLines.map(([a, b], i) => (
              <p key={i} className={i === 2 ? "center" : ""}>
                {i === 0 ? <><span className="w">{a}</span><span className="g">{b}</span></>
                  : i === 1 ? <><span className="g">{a}</span><span className="w">{b}</span></>
                  : <><span className="w">{a}</span><span className="g">{b}</span></>}
              </p>
            ))}
          </div>
          <span className="gold-bar left" />
          <div className="icon-strip"><Img src={site.images.iconStrip} /></div>
          <div className="bar-photo">
            <Img src={site.images.barPhoto} />
            <div className="quote"><p>{h.quote}</p><span className="gold-bar small" /></div>
          </div>
          <Link to="/food" className="btn-mini">{h.cardButton} <ArrowRight /></Link>
        </section>

        {/* ---- Info sections linked from the hamburger menu. Edit text in src/data/site.json ---- */}
        <div className="info">
          <section id="about" className="info-section">
            <SectionHeader title={site.about.title} />
            <p>{site.about.text || empty}</p>
          </section>
          <section id="find-us" className="info-section">
            <SectionHeader title={f.title} />
            <p>{f.address || empty}</p>
            {f.hours ? <p>{f.hours}</p> : null}
            {f.mapUrl ? <a className="pill-outline" href={f.mapUrl} target="_blank" rel="noopener noreferrer">OPEN IN MAPS</a> : null}
          </section>
          <section id="contact" className="info-section">
            <SectionHeader title={c.title} />
            {!(c.phone || c.whatsapp || c.email || c.instagram) && <p>{empty}</p>}
            {c.phone ? <p><a href={`tel:${c.phone.replace(/\s/g, "")}`}>{c.phone}</a></p> : null}
            {c.whatsapp ? <p><a href={c.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a></p> : null}
            {c.email ? <p><a href={`mailto:${c.email}`}>{c.email}</a></p> : null}
            {c.instagram ? <p><a href={c.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></p> : null}
          </section>
        </div>
      </div>
    </div>
  );
}
