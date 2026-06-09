import useInView from "../hooks/useInView";
import SectionTitle from "../components/SectionTitle";
import { ABOUT_INFO } from "../data/portfolio";

export default function About() {
  const [ref, visible] = useInView();

  return (
    <section id="about" style={{ minHeight:"100vh", padding:"80px 0", position:"relative" }}>
      <div ref={ref} style={{ maxWidth:1100, margin:"0 auto", padding:"0 40px", zIndex:2, position:"relative" }}>
        <SectionTitle label="About Me" />
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"center" }}>

          {/* Left */}
          <div style={{ opacity:visible?1:0, transform:visible?"translateX(0)":"translateX(-40px)", transition:"all 0.7s ease" }}>
            <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:32, fontWeight:700, color:"#fff", marginBottom:20, lineHeight:1.2 }}>
              Fresh Dev,<br />
              <span style={{ color:"#6366f1" }}>Sharp Skills</span>
            </h2>
            <p style={{ color:"#94a3b8", lineHeight:1.8, fontSize:15, marginBottom:16 }}>
              A motivated Full Stack Developer freshly graduated from VNSGU Surat with a BCA degree. I've built real-world projects from scratch, turning requirements into shipped, working applications.
            </p>
            <p style={{ color:"#94a3b8", lineHeight:1.8, fontSize:15, marginBottom:28 }}>
              My expertise spans modern frontend frameworks like React to robust backend APIs with Node.js &amp; Express, database design in MongoDB and MySQL, and clean version control practices with Git.
            </p>
            <div style={{ display:"flex", gap:24 }}>
              {[["1","Project Shipped"],["5+","Tech Stack"],["BCA","Degree"]].map(([val, label]) => (
                <div key={label} style={{ textAlign:"center" }}>
                  <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:28, fontWeight:800, color:"#6366f1" }}>{val}</div>
                  <div style={{ fontSize:11, color:"#64748b", fontWeight:500, marginTop:2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right – info card */}
          <div style={{ opacity:visible?1:0, transform:visible?"translateX(0)":"translateX(40px)", transition:"all 0.7s ease 0.2s" }}>
            <div className="card-3d" style={{
              background:"rgba(255,255,255,0.03)", border:"1px solid rgba(99,102,241,0.2)",
              borderRadius:20, padding:32, boxShadow:"0 8px 32px rgba(0,0,0,0.3)",
            }}>
              <div style={{ fontSize:13, fontWeight:600, color:"#6366f1", marginBottom:20, textTransform:"uppercase", letterSpacing:2 }}>Quick Info</div>
              {ABOUT_INFO.map(({ icon, label, value }) => (
                <div key={label} style={{ display:"flex", gap:14, alignItems:"flex-start", marginBottom:16 }}>
                  <span style={{ fontSize:16 }}>{icon}</span>
                  <div>
                    <div style={{ fontSize:11, color:"#64748b", fontWeight:600, textTransform:"uppercase", letterSpacing:1 }}>{label}</div>
                    <div style={{ fontSize:14, color:"#cbd5e1", marginTop:2 }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
