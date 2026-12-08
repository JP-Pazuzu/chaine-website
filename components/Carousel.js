"use client";
import { useEffect, useRef, useState } from "react";
export default function Carousel({ photos }) {
  const track = useRef(null);
  const [playing, setPlaying] = useState(true); // paused while hovered or touched
  const move = () => {
    const t = track.current, step = t.firstElementChild.offsetWidth + 6;
    const end = t.scrollLeft + t.clientWidth >= t.scrollWidth - 5;
    if (end) t.scrollTo({ left: 0, behavior: "smooth" });
    else t.scrollBy({ left: step, behavior: "smooth" });
  };
  useEffect(() => {
    if (!playing || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => move(), 4500);
    return () => clearInterval(id);
  }, [playing]);
  return (
    <div className="carousel" role="region" aria-label="Event photos">
      <div className="track" ref={track} tabIndex={0}
        onMouseEnter={() => setPlaying(false)} onMouseLeave={() => setPlaying(true)}
        onTouchStart={() => setPlaying(false)} onFocus={() => setPlaying(false)} onBlur={() => setPlaying(true)}>{photos.map((p) => (
          <div className="frame" key={p.src}>
            <img className="blur" src={p.src} alt="" aria-hidden="true" />
            <img className="photo" src={p.src} alt={p.alt} />
          </div>))}</div>
    </div>
  );
}
