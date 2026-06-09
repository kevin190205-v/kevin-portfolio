import { useState, useEffect } from "react";

const ORBS = [
  { x:"10%", y:"15%", size:400, delay:0,   color:"rgba(99,102,241,1)"  },
  { x:"75%", y:"10%", size:350, delay:2,   color:"rgba(139,92,246,1)"  },
  { x:"60%", y:"70%", size:300, delay:4,   color:"rgba(59,130,246,1)"  },
  { x:"5%",  y:"75%", size:250, delay:1.5, color:"rgba(168,85,247,1)"  },
];

function FloatingOrb({ x, y, size, delay, color }) {
  return (
    <div style={{
      position:"absolute", left:x, top:y,
      width:size, height:size, borderRadius:"50%",
      background:color, filter:"blur(60px)", opacity:0.18,
      animation:`floatOrb ${6 + delay}s ease-in-out infinite alternate`,
      animationDelay:`${delay}s`, pointerEvents:"none",
    }} />
  );
}

export default function Background() {
  const [mouse, setMouse] = useState({ x:0, y:0 });

  useEffect(() => {
    const onMove = e => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      {/* Orbs */}
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none" }}>
        {ORBS.map((o, i) => <FloatingOrb key={i} {...o} />)}
      </div>

      {/* Mouse glow */}
      <div style={{
        position:"fixed", pointerEvents:"none", zIndex:1,
        width:500, height:500, borderRadius:"50%",
        background:"radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
        transform:"translate(-50%,-50%)",
        left:mouse.x, top:mouse.y,
        transition:"left 0.15s, top 0.15s",
      }} />
    </>
  );
}
