"use client";
import { useEffect, useRef, useState } from "react";
export default function Carousel({ photos }) {
  const track = useRef(null);
  const [playing, setPlaying] = useState(true);
  const move = (dir) => {
    const t = track.current, step = t.firstElementChild.offsetWidth + 6;
    const end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 5;
    if (dir > 0 && end) t.scrollTo({ left: 0, behavior: "smooth" });
    else t.scrollBy({ left: dir * step, behavior: "smooth" });
  };
  useEffect(() => {
    if (!playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => move(1), 4500);
    return () => clearInterval(id);
  }, [playing]);
  return (
    <div className="carousel" role="region" aria-label="Event photos">
      <div className="track" ref={track}>{photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} />)}</div>
      <div className="controls">
        <button onClick={() => move(-1)}>Previous</button>
        <button onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Play"}</button>
        <button onClick={() => move(1)}>Next</button>
      </div>
    </div>
  );
}
