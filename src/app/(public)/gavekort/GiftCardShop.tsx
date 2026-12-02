"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { buildGiftCardUrl, heightFromMessage, isGeckoOrigin } from "@/lib/booking";

/** Højde indtil Gecko har meldt sin første højde. */
const FALLBACK_HEIGHT = 900;

/**
 * Geckos gavekortshop som iframe. Samme opsætning som bookingen på /book:
 * højden kommer fra Geckos postMessage, kun fra deres domæne og vores ramme.
 */
export function GiftCardShop() {
  const [loaded, setLoaded] = useState(false);
  const [height, setHeight] = useState<number | null>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!isGeckoOrigin(event.origin)) return;
      if (event.source !== frameRef.current?.contentWindow) return;
      const next = heightFromMessage(event.data);
      if (next) setHeight(next);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="w-full">
      <div className="relative w-full bg-cream rounded-2xl border border-sand/70 overflow-hidden">
        {!loaded && (
          <div className="absolute inset-x-0 top-0 h-[400px] flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-cognac border-t-transparent rounded-full animate-spin" />
              <p className="text-textMuted text-sm">Indlæser gavekort…</p>
            </div>
          </div>
        )}
        <iframe
          ref={frameRef}
          src={buildGiftCardUrl()}
          title="Køb gavekort til Skønhedsklinik Aarhus"
          allow="payment; publickey-credentials-get *"
          scrolling={height ? "no" : "auto"}
          onLoad={() => setLoaded(true)}
          style={{ height: `${height ?? FALLBACK_HEIGHT}px` }}
          className="relative z-10 block w-full border-0"
        />
      </div>

      {/* Vej ud, hvis betalingen driller i fx Metas in-app browser. */}
      <div className="flex justify-center mt-4">
        <a
          href={buildGiftCardUrl({ embedded: false })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-textMuted hover:text-cognac transition-colors text-sm"
        >
          Problemer med købet? <span className="font-medium">Åbn i nyt vindue</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
