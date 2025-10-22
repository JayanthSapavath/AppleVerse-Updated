import { useEffect, useState } from "react";

export default function AppleCatcher() {
  const [x, setX] = useState(150);           // basket X (0..300)
  const [apples, setApples] = useState([]);  // {id,x,y}
  const [score, setScore] = useState(0);
  const [miss, setMiss] = useState(0);
  const [running, setRunning] = useState(false);
  const [catchEffect, setCatchEffect] = useState(false);
  const speed = 2; // falling speed (px per tick) - slower for better gameplay

  // mouse cursor control
  useEffect(() => {
    const onMouseMove = (e) => {
      if (!running) return;
      const rect = document.getElementById("catcher-area")?.getBoundingClientRect();
      if (!rect) return;
      const rel = e.clientX - rect.left;
      setX(Math.max(0, Math.min(300, rel - 40)));
    };

    const onTouchMove = (e) => {
      if (!running) return;
      const t = e.touches?.[0];
      if (!t) return;
      const rect = document.getElementById("catcher-area")?.getBoundingClientRect();
      if (!rect) return;
      const rel = t.clientX - rect.left;
      setX(Math.max(0, Math.min(300, rel - 40)));
    };

    const gameArea = document.getElementById("catcher-area");
    if (gameArea) {
      gameArea.addEventListener("mousemove", onMouseMove);
      gameArea.addEventListener("touchmove", onTouchMove, { passive: true });
      
      return () => {
        gameArea.removeEventListener("mousemove", onMouseMove);
        gameArea.removeEventListener("touchmove", onTouchMove);
      };
    }
  }, [running]);

  // spawn + tick + collision detection
  useEffect(() => {
    if (!running) return;
    
    const dropper = setInterval(() => {
      setApples(a => [...a, { id: crypto.randomUUID(), x: Math.random()*300, y: 0 }]);
    }, 800);
    
    const tick = setInterval(() => {
      setApples(currentApples => {
        const kept = [];
        currentApples.forEach(p => {
          const newY = p.y + speed;
          
          if (newY > 320) { // apple reached bottom - check collision
            // basket center ~ x+40, apple center ~ p.x+12
            const basketCenter = x + 40;
            const appleCenter = p.x + 12;
            const distance = Math.abs(basketCenter - appleCenter);
            
            if (distance < 50) { // larger collision radius
              setScore(s => s + 1);
              setCatchEffect(true);
              setTimeout(() => setCatchEffect(false), 200);
              // Apple caught - remove from game
            } else {
              setMiss(m => m + 1);
              // Apple missed - remove from game
            }
            // Don't add to kept array - apple is processed
          } else {
            // Apple still falling - keep it with updated position
            kept.push({ ...p, y: newY });
          }
        });
        return kept;
      });
    }, 16);
    
    return () => { clearInterval(dropper); clearInterval(tick); };
  }, [running, x, speed]); // Include x and speed in dependencies

  useEffect(() => { if (miss >= 3 && running) setRunning(false); }, [miss, running]);

  const start = () => { setScore(0); setMiss(0); setApples([]); setRunning(true); };

  return (
    <div style={{ maxWidth: 360, margin: "24px auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <div>🍎 Score: {score}</div>
        <div>❌ Miss: {miss}/3</div>
        {!running
          ? <button onClick={start} className="btn-primary">Start</button>
          : <button onClick={() => setRunning(false)} className="btn-secondary">Pause</button>}
      </div>

      <div id="catcher-area" style={{
        position: "relative", width: 360, height: 360, border: "2px solid #333",
        borderRadius: 16, background: "linear-gradient(180deg,#e8ffe8,#d5f2d5)", overflow: "hidden",
        touchAction: "none", cursor: "crosshair"
      }}>
        {apples.map(p => (
          <div key={p.id} style={{
            position: "absolute", left: p.x, top: p.y, fontSize: 22, pointerEvents: "none"
          }}>🍎</div>
        ))}
        {/* Basket */}
        <div style={{
          position: "absolute", left: x, bottom: 10, width: 80, height: 20,
          background: catchEffect 
            ? "linear-gradient(to bottom, #32CD32 0%, #228B22 50%, #32CD32 100%)"
            : "linear-gradient(to bottom, #8B4513 0%, #A0522D 50%, #8B4513 100%)",
          borderRadius: "8px 8px 12px 12px",
          border: "2px solid #654321",
          boxShadow: catchEffect
            ? "inset 0 2px 0 rgba(255,255,255,.5), 0 0 10px rgba(50,205,50,.8)"
            : "inset 0 2px 0 rgba(255,255,255,.3), 0 2px 4px rgba(0,0,0,.3)",
          transition: "all 0.2s ease"
        }}>
          {/* Basket weave pattern */}
          <div style={{
            position: "absolute", top: 2, left: 2, right: 2, bottom: 2,
            background: "repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(0,0,0,.1) 4px, rgba(0,0,0,.1) 8px)",
            borderRadius: "6px 6px 10px 10px"
          }}/>
          {/* Basket handle */}
          <div style={{
            position: "absolute", top: -6, left: "50%", transform: "translateX(-50%)",
            width: 24, height: 12,
            border: "3px solid #654321", borderBottom: "none",
            borderRadius: "12px 12px 0 0", background: "transparent"
          }}/>
        </div>
      </div>

      {!running && miss >= 3 &&
        <div style={{ textAlign: "center", marginTop: 8 }}>
          <p style={{ color: "#ff4757", fontWeight: "bold", fontSize: "16px" }}>
            Game over! You missed 3 apples!
          </p>
          <p>Final score: <b>{score}</b></p>
        </div>
      }
      <p style={{ textAlign: "center", fontSize: 12, opacity: .7, marginTop: 6 }}>
        Controls: Move your mouse cursor or finger over the game area
      </p>
    </div>
  );
}

