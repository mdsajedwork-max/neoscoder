"use client";

import React, { useEffect, useState } from "react";

const MODELS = ["Ultra", "Edge", "Pro"];

/** Mobile showcase: SKYBOOK <model> fades out/in through the lineup, with dots underneath. */
export default function ModelCycler() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  const goTo = (next: number) => {
    setVisible(false);
    setTimeout(() => {
      setIndex(next);
      setVisible(true);
    }, 450);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => goTo((index + 1) % MODELS.length), 3200);
    return () => clearInterval(id);
  }, [index]);

  return (
    <div className="flex flex-col items-center gap-4">
      <h2 className="font-sans font-black uppercase tracking-widest text-2xl text-white text-center leading-tight">
        SKYBOOK{" "}
        <span
          className="inline-block text-transparent"
          style={{
            WebkitTextStroke: "1.5px #fff",
            transition: "opacity 0.45s ease, transform 0.45s ease",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(8px)",
          }}
        >
          {MODELS[index]}
        </span>
      </h2>
      <div className="flex gap-2.5" role="tablist" aria-label="Skybook models">
        {MODELS.map((m, i) => (
          <button
            key={m}
            role="tab"
            aria-selected={i === index}
            aria-label={`Skybook ${m}`}
            onClick={() => i !== index && goTo(i)}
            className={`h-2 rounded-full transition-all duration-500 ${i === index ? "w-6 bg-white" : "w-2 bg-white/30"}`}
          />
        ))}
      </div>
    </div>
  );
}
