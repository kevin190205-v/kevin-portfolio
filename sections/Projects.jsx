import useInView from "../hooks/useInView";
import SectionTitle from "../components/SectionTitle";
import { PROJECT } from "../data/portfolio";

export default function Projects() {
  const [ref, visible] = useInView();

  return (
    <section id="projects" style={{ minHeight:"100vh", padding:"80px 0", position:"relative" }}>
      <div ref={ref} style={{ maxWidth:1100, margin:"0 auto", padding:"0 40px", zIndex:2, position:"relative" }}>
        <SectionTitle label="Projects" />

        <div style={{ opacity:visible?1:0, transform:visible?"translateY(0)":"translateY(40px)", transition:"all 0.7s ease" }}>
          <div className="card-3d" style={{
            background:"rgba(255,255,255,0.03)", border:"1px solid rgba(99,102,241,0.25)",
            borderRadius:24, overflow:"hidden", boxShadow:"0 8px 40px rgba(0,0,0,0.4)",
          }}>
            {/* Browser bar */}
            <div style={{
              background:"linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))",
              borderBottom:"1px solid rgba(99,102,241,0.15)", padding:"18px 28px",
              display:"flex", alignItems:"center", gap:12,
            }}>
              <div style={{ display:"flex", gap:6 }}>
                {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width:12, height:12, borderRadius:"50%", background:c }} />)}
              </div>
              <div style={{ flex:1, background:"rgba(0,0,0,0.3)", borderRadius:6, padding:"5px 14px", fontSize:12, color:"#64748b", fontFamily:"monospace" }}>
                github.com/kevinvaghasiya192/Ecomm
              </div>
            </div>

            <div style={{ padding:32 }}>
              <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", flexWrap:"wrap", gap:16, marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:12, color:"#6366f1", fontWeight:600, textTransform:"uppercase", letterSpacing:2, marginBottom:8 }}>Featured Project</div>
                  <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:28, fontWeight:800, color:"#fff", marginBottom:6 }}>{PROJECT.name}</h3>
                  <p style={{ color:"#94a3b8", fontSize:14 }}>{PROJECT.subtitle}</p>
                </div>
                <a href={PROJECT.github} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{
                  padding:"10px 24px", borderRadius:10, fontWeight:600, fontSize:13,
                  background:"rgba(99,102,241,0.15)", color:"#a5b4fc",
                  border:"1px solid rgba(99,102,241,0.3)", textDecoration:"none",
                  display:"inline-flex", alignItems:"center", gap:8,
                }}>⬡ View on GitHub</a>
              </div>

              <p style={{ color:"#94a3b8", lineHeight:1.8, fontSize:15, marginBottom:24 }}>{PROJECT.description}</p>

              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:28 }}>
                {PROJECT.features.map(f => (
                  <div key={f.title} style={{ background:"rgba(99,102,241,0.06)", borderRadius:12, padding:16, border:"1px solid rgba(99,102,241,0.12)" }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{f.icon}</div>
                    <div style={{ fontWeight:700, color:"#e2e8f0", fontSize:13, marginBottom:6 }}>{f.title}</div>
                    <div style={{ fontSize:12, color:"#64748b", lineHeight:1.5 }}>{f.desc}</div>
                  </div>
                ))}
              </div>

              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {PROJECT.tags.map(t => (
                  <span key={t} className="skill-chip" style={{
                    padding:"5px 14px", borderRadius:20, fontSize:12, fontWeight:600,
                    background:"rgba(99,102,241,0.1)", color:"#a5b4fc",
                    border:"1px solid rgba(99,102,241,0.25)",
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
