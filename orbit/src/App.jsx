import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import MenuPage from "./pages/MenuPage.jsx";
import food from "./data/food.json";
import drinks from "./data/drinks.json";

// Scroll to #hash targets (About / Find Us / Contact) or to the top on page change.
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/food" element={<MenuPage data={food} theme="food" />} />
        <Route path="/drinks" element={<MenuPage data={drinks} theme="drinks" />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
