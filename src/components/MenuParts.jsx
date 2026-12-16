import { Link } from "react-router-dom";
import Img from "./Img.jsx";
import { ArrowUp } from "./Icons.jsx";

export function SectionHeader({ title, description }) {
  return (
    <div className="section-header">
      <div className="title-row">
        <h2>{title}</h2>
        <span className="gold-rule" />
      </div>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export function MenuCard({ item }) {
  return (
    <article className="menu-card">
      <div className="menu-card-img"><Img src={item.image} alt={item.name} /></div>
      <div className="menu-card-text">
        <h3>{item.name}</h3>
        <p className="desc">{item.description}</p>
        <p className="price">{item.price}</p>
      </div>
    </article>
  );
}

export function Chips({ chips, active, onSelect }) {
  return (
    <div className="chips" role="tablist" aria-label="Categories">
      {chips.map(([id, label]) => (
        <button key={id} className={`chip ${active === id ? "is-active" : ""}`} onClick={() => onSelect(id)} aria-pressed={active === id}>
          {label}
        </button>
      ))}
    </div>
  );
}

export function BackToTop() {
  return (
    <button className="pill-outline" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <ArrowUp /> BACK TO TOP
    </button>
  );
}

export function PillLink({ to, children }) {
  return (
    <Link className="pill-outline" to={to}>
      <ArrowUp /> {children}
    </Link>
  );
}
