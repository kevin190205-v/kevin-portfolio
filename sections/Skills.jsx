import useInView from "../hooks/useInView";
import SectionTitle from "../components/SectionTitle";
import { SKILLS, SKILL_CATEGORIES } from "../data/portfolio";

function SkillBar({ skill, visible, i }) {
  return (
    <div style={{ opacity:visible?1:0, transform:visible?"translateY(0)":"translateY(30px)", transition:`all 0.5s ease ${i*80}ms` }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
        <span style={{ color:"#e2e8f0", fontWeight:600, fontSize:14, display:"flex", alignItems:"center", gap:6 }}>
          <span>{skill.icon}</span>{skill.name}
        </span>
        <span style={{ color:skill.color, fontWeight:700, fontSize:13 }}>{skill.level}%</span>
      </div>
      <div style={{ height:6, borderRadius:10, background:"rgba(255,255,255,0.08)", overflow:"hidden" }}>
        <div style={{
          height:"100%", borderRadius:10,
          background:`linear-gradient(90deg, ${skill.color}, ${skill.color}99)`,
          width: visible ? `${skill.level}%` : "0%",
          transition:`width 1.2s cubic-bezier(0.4,0,0.2,1) ${i*80+200}ms`,
          boxShadow:`0 0 10px ${skill.color}66`,
        }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const [ref, visible] = useInView();

  return (
    <section id="skills" style={{ minHeight:"100vh", padding:"80px 0", position:"relative" }}>
      <div ref={ref} style={{ maxWidth:1100, margin:"0 auto", padding:"0 40px", zIndex:2, position:"relative" }}>
        <SectionTitle label="Skills" />
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48 }}>

          {/* Bars */}
          <div>
            <h3 style={{ color:"#fff", fontWeight:700, fontSize:18, marginBottom:28, fontFamily:"'Space Grotesk',sans-serif" }}>Technical Proficiency</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
              {SKILLS.map((s, i) => <SkillBar key={s.name} skill={s} visible={visible} i={i} />)}
            </div>
          </div>

          {/* Category cards */}
          <div style={{ opacity:visible?1:0, transition:"opacity 0.7s ease 0.3s" }}>
            <h3 style={{ color:"#fff", fontWeight:700, fontSize:18, marginBottom:28, fontFamily:"'Space Grotesk',sans-serif" }}>Core Expertise</h3>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {SKILL_CATEGORIES.map((cat, i) => (
                <div key={cat.title} className="card-3d skill-chip" style={{
                  background:"rgba(255,255,255,0.03)", border:"1px solid rgba(99,102,241,0.2)",
                  borderRadius:16, padding:20,
                  opacity:visible?1:0, transform:visible?"translateY(0)":"translateY(20px)",
                  transition:`all 0.5s ease ${i*100+300}ms`,
                }}>
                  <div style={{ fontSize:22, marginBottom:10 }}>{cat.icon}</div>
                  <div style={{ fontWeight:700, color:"#e2e8f0", fontSize:14, marginBottom:10 }}>{cat.title}</div>
                  {cat.items.map(it => (
                    <div key={it} style={{ fontSize:12, color:"#64748b", padding:"3px 0", borderBottom:"1px solid rgba(255,255,255,0.04)" }}>{it}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
