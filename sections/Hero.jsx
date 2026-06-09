import { FLOATING_TECH } from "../data/portfolio";

function TechBadge({ name, delay }) {
  return (
    <span style={{
      display:"inline-block", padding:"4px 12px", borderRadius:20,
      fontSize:12, fontWeight:600,
      border:"1px solid rgba(99,102,241,0.4)", color:"#a5b4fc",
      background:"rgba(99,102,241,0.08)",
      animation:"fadeUp 0.6s ease forwards",
      animationDelay:`${delay}ms`, opacity:0,
      backdropFilter:"blur(4px)",
    }}>{name}</span>
  );
}

function OrbitalRing() {
  return (
    <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:420, height:420, zIndex:-1 }}>
      <div style={{ position:"absolute", inset:0, borderRadius:"50%", border:"1px solid rgba(99,102,241,0.15)", animation:"pulseRing 4s ease-in-out infinite" }} />
      <div style={{ position:"absolute", inset:30, borderRadius:"50%", border:"1px dashed rgba(139,92,246,0.2)", animation:"spinSlow 20s linear infinite" }}>
        {[0,60,120,180,240,300].map(deg => (
          <div key={deg} style={{
            position:"absolute", top:"50%", left:"50%",
            width:6, height:6, borderRadius:"50%", background:"#6366f1",
            transform:`rotate(${deg}deg) translateX(130px) translateY(-50%)`,
            boxShadow:"0 0 8px #6366f1",
          }} />
        ))}
      </div>
      <div style={{ position:"absolute", inset:70, borderRadius:"50%", border:"1px dashed rgba(99,102,241,0.15)", animation:"spinReverse 15s linear infinite" }} />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
      <div style={{ position:"relative", zIndex:2, textAlign:"center", maxWidth:800, padding:"0 24px" }}>
        <OrbitalRing />

        {/* Avatar */}
        <div style={{ animation:"floatY 4s ease-in-out infinite", marginBottom:28 }}>
          <div style={{
            width:100, height:100, borderRadius:"50%", margin:"0 auto",
            background:"linear-gradient(135deg, #6366f1, #8b5cf6, #3b82f6)",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:40, fontWeight:800, color:"#fff",
            boxShadow:"0 0 40px rgba(99,102,241,0.5), 0 0 80px rgba(99,102,241,0.2)",
            border:"3px solid rgba(255,255,255,0.1)",
          }}>KV</div>
        </div>

        <div style={{ fontSize:13, fontWeight:600, letterSpacing:4, color:"#6366f1", textTransform:"uppercase", marginBottom:16, animation:"fadeUp 0.6s ease forwards" }}>
          Full Stack Developer
        </div>

        <h1 style={{
          fontFamily:"'Space Grotesk',sans-serif",
          fontSize:"clamp(42px,7vw,80px)", fontWeight:800, lineHeight:1.05,
          background:"linear-gradient(135deg, #fff 0%, #a5b4fc 50%, #8b5cf6 100%)",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          backgroundSize:"200% 200%",
          animation:"gradShift 5s ease infinite, fadeUp 0.7s ease 0.1s forwards",
          opacity:0, letterSpacing:-2, marginBottom:20,
        }}>
          Kevin Vaghasiya
        </h1>

        <p style={{ color:"#94a3b8", fontSize:16, lineHeight:1.7, maxWidth:540, margin:"0 auto 36px", animation:"fadeUp 0.7s ease 0.2s forwards", opacity:0 }}>
          Building scalable web applications with React &amp; Node.js. Passionate about clean code, great UX, and turning ideas into production-ready software.
        </p>

        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap", marginBottom:40, animation:"fadeUp 0.7s ease 0.35s forwards", opacity:0 }}>
          {FLOATING_TECH.map((t, i) => <TechBadge key={t} name={t} delay={i * 60 + 400} />)}
        </div>

        <div style={{ display:"flex", gap:16, justifyContent:"center", animation:"fadeUp 0.7s ease 0.5s forwards", opacity:0 }}>
          <a href="#projects" className="btn-primary" style={{
            padding:"13px 32px", borderRadius:10, fontWeight:700, fontSize:14,
            background:"linear-gradient(135deg, #6366f1, #8b5cf6)", color:"#fff",
            textDecoration:"none", boxShadow:"0 4px 20px rgba(99,102,241,0.4)",
            display:"inline-block",
          }}>View Projects</a>
          <a href="#contact" className="btn-primary" style={{
            padding:"13px 32px", borderRadius:10, fontWeight:700, fontSize:14,
            background:"transparent", color:"#a5b4fc",
            border:"1px solid rgba(99,102,241,0.4)", textDecoration:"none",
            display:"inline-block",
          }}>Hire Me</a>
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position:"absolute", bottom:40, left:"50%", transform:"translateX(-50%)", animation:"floatY 2s ease-in-out infinite" }}>
        <div style={{ width:24, height:40, border:"2px solid rgba(99,102,241,0.4)", borderRadius:12, display:"flex", justifyContent:"center", paddingTop:6 }}>
          <div style={{ width:4, height:8, background:"#6366f1", borderRadius:2, animation:"floatY 1.5s ease-in-out infinite" }} />
        </div>
      </div>
    </section>
  );
}
