export default function Footer() {
  return (
    <footer style={{
      textAlign:"center", padding:"32px 24px",
      borderTop:"1px solid rgba(99,102,241,0.1)",
      color:"#475569", fontSize:13, zIndex:2, position:"relative",
    }}>
      <span style={{ fontFamily:"'Space Grotesk',sans-serif", color:"#6366f1", fontWeight:700 }}>&lt;Kevin /&gt;</span>
      {" · Built with React · "}
      <span style={{ color:"#6366f1" }}>2025</span>
    </footer>
  );
}
