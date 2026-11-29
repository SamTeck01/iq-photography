"use client";
import { useState } from "react";
import { mapEmbedSrc } from "@/lib/site";

/** Street-level map of the Oyo studio; skeleton shows until the iframe loads. */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative h-[220px] overflow-hidden rounded-photo bg-[#2a2927] md:h-[260px]">
      {!loaded && (
        <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <div className="absolute inset-0 animate-pulse bg-[linear-gradient(110deg,#2a2927_30%,#3a3936_50%,#2a2927_70%)]" />
          <span className="relative text-xs text-muted-dark">Loading map…</span>
        </div>
      )}
      <iframe title="Map to IQ Photography Oyo, Kamil Building, Tengba, Oyo"
        src={mapEmbedSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`} />
    </div>
  );
}
