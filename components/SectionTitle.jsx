export default function SectionTitle({ label }) {
  return (
    <div style={{ marginBottom:56, textAlign:"center" }}>
      <div style={{ display:"inline-flex", alignItems:"center", gap:12 }}>
        <div style={{ height:1, width:40, background:"linear-gradient(to right, transparent, #6366f1)" }} />
        <span style={{ fontSize:11, fontWeight:700, color:"#6366f1", textTransform:"uppercase", letterSpacing:4 }}>
          {label}
        </span>
        <div style={{ height:1, width:40, background:"linear-gradient(to left, transparent, #6366f1)" }} />
      </div>
    </div>
  );
}
