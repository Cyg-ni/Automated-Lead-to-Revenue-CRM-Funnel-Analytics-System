import { useEffect, useRef, useState } from "react";

// Swap these URLs for your real screenshots later (e.g., "/images/dashboard.png")
const DUMMY_IMAGES = [
  { id: 1, src: "https://picsum.photos/id/1015/500/700", alt: "Workflow preview 1" },
  { id: 2, src: "https://picsum.photos/id/1018/500/700", alt: "Workflow preview 2" },
  { id: 3, src: "https://picsum.photos/id/1025/500/700", alt: "Workflow preview 3" },
  { id: 4, src: "https://picsum.photos/id/1039/500/700", alt: "Workflow preview 4" },
  { id: 5, src: "https://picsum.photos/id/1043/500/700", alt: "Workflow preview 5" },
  { id: 6, src: "https://picsum.photos/id/1050/500/700", alt: "Workflow preview 6" },
  { id: 7, src: "https://picsum.photos/id/1060/500/700", alt: "Workflow preview 7" },
  { id: 8, src: "https://picsum.photos/id/1069/500/700", alt: "Workflow preview 8" },
  { id: 9, src: "https://picsum.photos/id/1074/500/700", alt: "Workflow preview 9" },
];

// Duplicated so wrapping happens far off-screen even on ultrawide monitors
const SLIDES = [...DUMMY_IMAGES, ...DUMMY_IMAGES].map((item, idx) => ({
  ...item,
  uid: `${item.id}-${idx}`,
}));

const CARD_STRIDE = 214; // Horizontal pixel distance between card centers
const AUTO_SPEED = 0.22; // Gentle continuous glide (set to 0 for manual drag only)

export default function HeroCarousel() {
  const [isDragging, setIsDragging] = useState(false);
  const cardRefs = useRef([]);

  const stateRef = useRef({
    pos: 0,
    vel: 0,
    isDragging: false,
    isHovered: false,
    lastX: 0,
    lastTime: 0,
  });

  useEffect(() => {
    let rafId;
    let prevTime = performance.now();
    const total = SLIDES.length;

    const renderCards = () => {
      const pos = stateRef.current.pos;

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        // Modular wrap: keeps every card continuously mapped in [-total/2, +total/2]
        let offset = (((i - pos) % total) + total) % total;
        if (offset > total / 2) offset -= total;

        const abs = Math.abs(offset);

        // Hide cards far off-screen so they wrap around invisibly
        if (abs > 6) {
          el.style.visibility = "hidden";
          continue;
        }

        el.style.visibility = "visible";

        const x = offset * CARD_STRIDE;
        const rotateY = Math.max(-38, Math.min(38, -offset * 12));
        const scale = 0.84 + Math.min(abs, 3.5) * 0.075;

        el.style.transform = `translate3d(${x}px, 0, 0) perspective(850px) rotateY(${rotateY}deg) scale(${scale})`;
        el.style.zIndex = String(Math.round(50 - abs * 5));
       
        el.style.zIndex = String(Math.max(1, Math.round(20 - abs * 3)));
      }
    };

    

    const tick = (now) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      const s = stateRef.current;

      if (!s.isDragging) {
        // Blend smoothly from your flick velocity back into idle glide (or 0 on hover)
        const targetVel = s.isHovered ? 0 : AUTO_SPEED;
        const decay = Math.pow(0.05, dt);
        s.vel = s.vel * decay + targetVel * (1 - decay);

        if (Math.abs(s.vel - targetVel) < 0.002) {
          s.vel = targetVel;
        }

        s.pos += s.vel * dt;
      }

      renderCards();
      rafId = requestAnimationFrame(tick);
    };

    renderCards();
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const s = stateRef.current;
    s.isDragging = true;
    s.vel = 0;
    s.lastX = e.clientX;
    s.lastTime = performance.now();
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const s = stateRef.current;
    if (!s.isDragging) return;

    const now = performance.now();
    const dt = Math.max((now - s.lastTime) / 1000, 0.001);
    const dx = e.clientX - s.lastX;
    const deltaPos = -dx / CARD_STRIDE;

    s.pos += deltaPos;

    // Track flick velocity with light smoothing for silky momentum on release
    const instantVel = Math.max(-35, Math.min(35, deltaPos / dt));
    s.vel = s.vel * 0.4 + instantVel * 0.6;

    s.lastX = e.clientX;
    s.lastTime = now;
  };

  const handlePointerUp = (e) => {
    const s = stateRef.current;
    if (!s.isDragging) return;

    // If you paused your mouse before letting go, don't carry old momentum
    if (performance.now() - s.lastTime > 80) {
      s.vel = 0;
    }

    s.isDragging = false;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheel = (e) => {
    // Supports two-finger horizontal trackpad scroll or Shift + mouse wheel
    const delta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.shiftKey
        ? e.deltaY
        : 0;

    if (!delta) return;
    stateRef.current.pos += delta / CARD_STRIDE;
  };

  return (
    <div
      className={`relative isolate z-0 w-full overflow-hidden overscroll-x-contain py-6 select-none touch-pan-y ${
        isDragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      onMouseEnter={() => {
        stateRef.current.isHovered = true;
      }}
      onMouseLeave={() => {
        stateRef.current.isHovered = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
    >
      <div className="relative mx-auto flex h-[380px] w-full items-center justify-center sm:h-[420px]">
        {SLIDES.map((item, idx) => (
          <div
            key={item.uid}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="absolute h-[310px] w-[220px] overflow-hidden rounded-[22px] shadow-md will-change-transform"
          >
            <img
              src={item.src}
              alt={item.alt}
              className="pointer-events-none h-full w-full object-cover"
              draggable={false}
            />
          </div>
        ))}
      </div>
    </div>
  );
}