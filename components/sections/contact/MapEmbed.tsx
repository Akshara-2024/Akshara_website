"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { fullAddress, site } from "@/content/site";

/** Loads Google Maps only when asked, keeping the page fast and free of third-party cookies until then. */
export function MapEmbed() {
  const [load, setLoad] = useState(false);
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-royal-50 shadow-soft ring-1 ring-ink/5 sm:aspect-[16/9] md:rounded-[44px]">
      {load ? (
        <iframe title={`Map showing ${site.name}, ${fullAddress()}`} src={site.map.embed} className="absolute inset-0 size-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_30%,#DCE1FB,transparent_50%),radial-gradient(circle_at_70%_70%,#FEF4C2,transparent_50%)] p-6 text-center">
          <div>
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-white text-berry shadow-soft">
              <Icon name="pin" className="size-8" />
            </span>
            <p className="mt-4 font-display text-lg font-bold text-ink">{fullAddress()}</p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
              <button type="button" onClick={() => setLoad(true)} className="inline-flex min-h-12 items-center justify-center rounded-full bg-royal px-6 font-display font-bold text-white shadow-lift transition hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star">
                Show map
              </button>
              <a href={site.map.link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 font-display font-bold text-ink shadow-soft transition hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-star">
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
