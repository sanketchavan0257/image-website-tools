import React, { useEffect, useRef } from 'react';
import { useImageStore } from '../../store/useImageStore';

interface AdSlotProps {
  position: 'left' | 'right' | 'inline';
  className?: string;
}

// Google AdSense identifiers (publisher + "Side-Ad" display unit)
const ADSENSE_CLIENT = 'ca-pub-8617183810697353';
const ADSENSE_SLOT = '7505071912';
// Ad unit used for the mobile / tablet "inline" ads. It reuses the Side-Ad unit for now;
// later you can create a separate "Mobile-Ad" unit in AdSense and paste its slot ID here.
const ADSENSE_SLOT_INLINE = '7505071912';

// TEMPORARY: true = shows a yellow dashed box so you can see where the ad goes.
// Set to false once ads are showing (or whenever you want the box gone).
const SHOW_DEBUG_BOX = true;

/**
 * AdSlot Component:
 * - Free users: renders a Google AdSense 160x600 ad (hidden on mobile/small screens < xl)
 * - Pro users: renders null (completely removed from DOM, no ad request is made)
 * The AdSense script itself is loaded once in index.html.
 */
export const AdSlot: React.FC<AdSlotProps> = ({ position, className = '' }) => {
  const isPro = useImageStore((s) => s.isPro);
  const adRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    if (isPro) return;
    const el = adRef.current;
    if (!el) return;
    // Never fill the same <ins> twice (React StrictMode / re-renders)
    if (el.getAttribute('data-adsbygoogle-status')) return;
    try {
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a not-yet-approved site: ignore silently
    }
  }, [isPro]);

  // If user is on Pro plan, do not render any ad container
  if (isPro) {
    return null;
  }

  const debugClasses = SHOW_DEBUG_BOX
    ? 'bg-yellow-100 border-2 border-dashed border-yellow-500'
    : '';

  // Inline ads: shown on mobile & tablets only (hidden from lg screens up, where the side ads are used)
  if (position === 'inline') {
    return (
      <aside
        aria-label="Advertisement"
        data-ad-position="inline"
        className={`lg:hidden w-full my-4 overflow-hidden rounded-xl ${debugClasses} ${className}`}
      >
        <p className="text-[10px] uppercase tracking-wider text-slate-400 text-center mb-1">Advertisement</p>
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: 'block' }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={ADSENSE_SLOT_INLINE}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  // Side ads: hidden on mobile & tablets, visible on large screens
  return (
    <aside
      aria-label="Advertisement"
      data-ad-position={position}
      className={`hidden xl:flex flex-col items-center justify-start self-start shrink-0 w-40 h-[600px] rounded-xl overflow-hidden transition-all ${debugClasses} ${className}`}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'inline-block', width: '160px', height: '600px' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={ADSENSE_SLOT}
      />
    </aside>
  );
};
