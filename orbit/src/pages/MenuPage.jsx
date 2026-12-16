import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import { SectionHeader, MenuCard, Chips, BackToTop, PillLink } from "../components/MenuParts.jsx";

export default function MenuPage({ data, theme }) {
  const [active, setActive] = useState("all");

  useEffect(() => {
    document.title = `${data.title[0]}${data.title.slice(1).toLowerCase()} – Orbit Meridian`;
    setActive("all");
  }, [data]);

  // Highlight the chip of the section currently in view.
  useEffect(() => {
    const els = data.sections.map((s) => document.getElementById(`${theme}-${s.id}`)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id.replace(`${theme}-`, ""));
      },
      { rootMargin: "-10% 0px -70% 0px" }
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => window.scrollY < 120 && setActive("all");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", onTop); };
  }, [data, theme]);

  const select = (id) => {
    setActive(id);
    const target = id === "all" ? document.getElementById(`${theme}-${data.sections[0].id}`) : document.getElementById(`${theme}-${id}`);
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={`page menu-page ${theme}`}>
      <div className="page-inner">
        <Header />
        <div className="page-title">
          <h1>{data.title}</h1>
          <p>{data.subtitle}</p>
        </div>
        <Chips chips={data.chips} active={active} onSelect={select} />
        <main className="menu-sections">
          {data.sections.map((s) => (
            <section key={s.id} id={`${theme}-${s.id}`} className="menu-section">
              <SectionHeader title={s.title} description={s.description} />
              <div className="items">
                {s.items.map((it, i) => <MenuCard key={`${s.id}-${i}`} item={it} />)}
              </div>
            </section>
          ))}
        </main>
        <div className="page-end">
          <BackToTop />
          <PillLink to={data.otherMenu.to}>{data.otherMenu.label}</PillLink>
        </div>
      </div>
    </div>
  );
}
