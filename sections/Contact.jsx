import { useState } from "react";
import useInView from "../hooks/useInView";
import SectionTitle from "../components/SectionTitle";
import { CONTACT_INFO } from "../data/portfolio";

export default function Contact() {
  const [ref, visible] = useInView();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("kevinvaghasiya11273@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" style={{ minHeight:"100vh", padding:"80px 0", position:"relative" }}>
      <div ref={ref} style={{ maxWidth:800, margin:"0 auto", padding:"0 40px", zIndex:2, position:"relative", textAlign:"center" }}>
        <SectionTitle label="Contact" />

        <div style={{ opacity:visible?1:0, transform:visible?"translateY(0)":"translateY(30px)", transition:"all 0.7s ease" }}>
          <h2 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:40, fontWeight:800, color:"#fff", marginBottom:16, letterSpacing:-1 }}>
            Let's Build Something<br />
            <span style={{ color:"#6366f1" }}>Together</span>
          </h2>
          <p style={{ color:"#94a3b8", fontSize:16, lineHeight:1.7, marginBottom:48 }}>
            I'm actively looking for full-time opportunities as a Full Stack Developer. Whether you have a project, a role, or just want to connect — my inbox is open.
          </p>

          {/* Info rows */}
          <div style={{ display:"flex", flexDirection:"column", gap:16, maxWidth:480, margin:"0 auto 48px" }}>
            {CONTACT_INFO.map(({ icon, label, value, copyable }) => (
              <div
                key={label}
                onClick={copyable ? handleCopy : undefined}
                style={{
                  display:"flex", alignItems:"center", gap:16,
                  background:"rgba(255,255,255,0.03)", borderRadius:14,
                  border:"1px solid rgba(99,102,241,0.18)", padding:"16px 24px",
                  cursor: copyable ? "pointer" : "default",
                  transition:"all 0.25s", textAlign:"left",
                }}
              >
                <span style={{ fontSize:20 }}>{icon}</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:11, color:"#64748b", fontWeight:600, textTransform:"uppercase", letterSpacing:1 }}>{label}</div>
                  <div style={{ fontSize:14, color:"#e2e8f0", marginTop:2 }}>{value}</div>
                </div>
                {copyable && (
                  <span style={{ fontSize:12, color:copied?"#4ade80":"#6366f1", fontWeight:600 }}>
                    {copied ? "✓ Copied!" : "Copy"}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div style={{ display:"flex", gap:16, justifyContent:"center" }}>
            <a href="https://github.com/kevinvaghasiya192" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{
              padding:"14px 36px", borderRadius:12, fontWeight:700, fontSize:14,
              background:"linear-gradient(135deg,#6366f1,#8b5cf6)", color:"#fff",
              textDecoration:"none", boxShadow:"0 4px 20px rgba(99,102,241,0.4)",
              display:"inline-flex", alignItems:"center", gap:8,
            }}>⬡ GitHub Profile</a>

            <button onClick={handleCopy} className="btn-primary" style={{
              padding:"14px 36px", borderRadius:12, fontWeight:700, fontSize:14,
              background:"transparent", color:"#a5b4fc",
              border:"1px solid rgba(99,102,241,0.4)",
              display:"inline-flex", alignItems:"center", gap:8,
            }}>
              {copied ? "✓ Email Copied!" : "📋 Copy Email"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
