import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import site from "../data/site.json";
import Img from "./Img.jsx";
import { Hamburger, Close } from "./Icons.jsx";

function NavPanel({ open, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [open, onClose]);

  return (
    <div className={`nav-root ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="nav-backdrop" onClick={onClose} />
      <nav className="nav-panel" id="site-nav" aria-label="Main navigation" role="dialog" aria-modal="true">
        <button ref={closeRef} className="nav-close" onClick={onClose} aria-label="Close menu" tabIndex={open ? 0 : -1}>
          <Close />
        </button>
        <p className="nav-hotel">{site.hotelName}</p>
        <ul>
          {site.nav.map((n) => (
            <li key={n.label}>
              <Link to={n.to} onClick={onClose} tabIndex={open ? 0 : -1}>{n.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default function Header({ bordered = true }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className={`site-header ${bordered ? "bordered" : ""}`}>
        <Link to="/" className="logo" aria-label={`${site.hotelName} – home`}>
          <Img src={site.images.logo} />
        </Link>
        <button className="burger" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="site-nav">
          <Hamburger />
        </button>
      </header>
      <NavPanel open={open} onClose={() => setOpen(false)} />
    </>
  );
}
