import { useState, useEffect } from "react";
import { NAV_LINKS } from "../data/portfolio";

export default function Navbar() {
  const [active, setActive]     = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: scrolled ? "14px 40px" : "22px 40px",
      background: scrolled ? "rgba(6,8,24,0.85)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(99,102,241,0.15)" : "none",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      transition: "all 0.3s ease",
    }}>
      {/* Logo */}
      <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:700, fontSize:20, letterSpacing:-0.5 }}>
        <span style={{ color:"#6366f1" }}>&lt;</span>
        <span style={{ color:"#e2e8f0" }}>Kevin</span>
        <span style={{ color:"#6366f1" }}>/&gt;</span>
      </div>

      {/* Links */}
      <div style={{ display:"flex", gap:32 }}>
        {NAV_LINKS.map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="nav-link"
            onClick={() => setActive(link)}
            style={{
              color: active === link ? "#818cf8" : "#94a3b8",
              fontWeight: active === link ? 600 : 400,
              fontSize: 14, position: "relative",
            }}
          >
            {link}
            {active === link && (
              <div style={{
                position:"absolute", bottom:-4, left:0, right:0,
                height:2, background:"#6366f1", borderRadius:2,
              }} />
            )}
          </a>
        ))}
      </div>
    </nav>
  );
}
