import React, { useEffect, useRef, useState } from 'react';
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

/** Tracks a CSS media query so we only mount the <ins> that is actually visible on this screen. */
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    }
    mql.addListener(onChange);
    return () => mql.removeListener(onChange);
  }, [query]);
  return matches;
}

/**
 * AdSlot Component:
 * - Free users: renders a Google AdSense ad
 *   - side ads (left/right): 160x600, only on xl screens and up
 *   - inline ad: short banner (320x100 phones / 728x90 tablets), only below lg screens
 * - Pro users: renders null (completely removed from DOM, no ad request is made)
 * - Only the ad that is visible on the current screen is mounted (no hidden ad requests).
 * - The inline ad box has a FIXED height, so the page never stretches on mobile.
 * - If AdSense returns no ad ("unfilled"), the whole box disappears instead of leaving an empty gap.
 * The AdSense script itself is loaded once in index.html.
 */
export const AdSlot: React.FC<AdSlotProps> = ({ position, className = '' }) => {
  const isPro = useImageStore((s) => s.isPro);
  const adRef = useRef<HTMLModElement | null>(null);
  const [unfilled, setUnfilled] = useState(false);

  const isInline = position === 'inline';
  const isBelowLg = useMediaQuery('(max-width: 1023px)');
  const isXlUp = useMediaQuery('(min-width: 1280px)');
  const shouldShow = isInline ? isBelowLg : isXlUp;

  // Inline ad size: small fixed banner so the box stays short (320x100 phones, 728x90 tablets)
  const [inlineSize] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth >= 768
      ? { width: 728, height: 90 }
      : { width: 320, height: 100 }
  );

  useEffect(() => {
    if (isPro || !shouldShow) return;
    const el = adRef.current;
    if (!el) return;
    // Never fill the same <ins> twice (React StrictMode / re-renders)
    if (el.getAttribute('data-adsbygoogle-status')) return;
    try {
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a not-yet-approved site: ignore silently
    }
  }, [isPro, shouldShow]);

  // Hide the whole box when AdSense has no ad to show
  useEffect(() => {
    setUnfilled(false);
    if (isPro || !shouldShow) return;
    const el = adRef.current;
    if (!el) return;
    const check = () => setUnfilled(el.getAttribute('data-ad-status') === 'unfilled');
    const observer = new MutationObserver(check);
    observer.observe(el, { attributes: true, attributeFilter: ['data-ad-status'] });
    check();
    return () => observer.disconnect();
  }, [isPro, shouldShow]);

  // If user is on Pro plan, or this ad is not for this screen size, do not render any ad container
  if (isPro || !shouldShow || unfilled) {
    return null;
  }

  const debugClasses = SHOW_DEBUG_BOX
    ? 'bg-yellow-100 border-2 border-dashed border-yellow-500'
    : '';

  // Inline ads: shown on mobile & tablets only (below lg, where the side ads are not used)
  if (isInline) {
    return (
      <aside
        aria-label="Advertisement"
        data-ad-position="inline"
        className={`lg:hidden w-full my-3 overflow-hidden ${className}`}
      >
        <p className="text-[10px] uppercase tracking-wider text-slate-400 text-center mb-1">Advertisement</p>
        {/* Fixed-height frame: whatever the ad does, this box never grows taller than the banner */}
        <div
          className={`flex justify-center items-start overflow-hidden ${debugClasses}`}
          style={{ height: `${inlineSize.height}px`, maxHeight: `${inlineSize.height}px` }}
        >
          <ins
            ref={adRef}
            className="adsbygoogle"
            style={{
              display: 'inline-block',
              width: `${inlineSize.width}px`,
              height: `${inlineSize.height}px`,
              maxWidth: '100%',
              maxHeight: `${inlineSize.height}px`,
              overflow: 'hidden',
            }}
            data-ad-client={ADSENSE_CLIENT}
            data-ad-slot={ADSENSE_SLOT_INLINE}
          />
        </div>
      </aside>
    );
  }

  // Side ads: visible on large screens only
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
