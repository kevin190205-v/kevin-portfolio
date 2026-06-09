import useInView from "../hooks/useInView";
import SectionTitle from "../components/SectionTitle";
import { EDUCATION } from "../data/portfolio";

export default function Education() {
  const [ref, visible] = useInView();

  return (
    <section id="education" style={{ minHeight:"100vh", padding:"80px 0", position:"relative" }}>
      <div ref={ref} style={{ maxWidth:1100, margin:"0 auto", padding:"0 40px", zIndex:2, position:"relative" }}>
        <SectionTitle label="Education" />

        <div style={{ position:"relative", maxWidth:700 }}>
          {/* Timeline line */}
          <div style={{ position:"absolute", left:19, top:0, bottom:0, width:2, background:"linear-gradient(to bottom, #6366f1, rgba(99,102,241,0.1))" }} />

          {EDUCATION.map((edu, i) => (
            <div key={i} style={{
              display:"flex", gap:24, marginBottom:32,
              opacity:visible?1:0, transform:visible?"translateX(0)":"translateX(-20px)",
              transition:`all 0.5s ease ${i*150}ms`,
            }}>
              <div style={{
                width:40, height:40, borderRadius:"50%", flexShrink:0,
                background: edu.highlight ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "rgba(99,102,241,0.15)",
                border:`2px solid ${edu.highlight ? "#6366f1" : "rgba(99,102,241,0.3)"}`,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:16, zIndex:1,
                boxShadow: edu.highlight ? "0 0 20px rgba(99,102,241,0.4)" : "none",
              }}>{edu.icon}</div>

              <div className="card-3d" style={{
                flex:1, background:"rgba(255,255,255,0.03)",
                border:`1px solid ${edu.highlight ? "rgba(99,102,241,0.35)" : "rgba(255,255,255,0.06)"}`,
                borderRadius:14, padding:"18px 22px",
              }}>
                <div style={{ fontSize:11, color:"#6366f1", fontWeight:600, textTransform:"uppercase", letterSpacing:2, marginBottom:6 }}>{edu.year}</div>
                <div style={{ fontWeight:700, color:"#e2e8f0", fontSize:16, marginBottom:4 }}>{edu.title}</div>
                <div style={{ color:"#94a3b8", fontSize:13, marginBottom:8 }}>{edu.school}</div>
                <span style={{
                  padding:"4px 12px", borderRadius:20, fontSize:12, fontWeight:600,
                  background: edu.highlight ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.06)",
                  color: edu.highlight ? "#a5b4fc" : "#94a3b8",
                  border:`1px solid ${edu.highlight ? "rgba(99,102,241,0.3)" : "rgba(255,255,255,0.1)"}`,
                }}>{edu.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
