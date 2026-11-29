import { mapsQuery, site, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="on-dark bg-ink pb-[110px] text-white md:pb-0">
      <div className="mx-auto flex max-w-container flex-wrap justify-between gap-10 px-5 pt-14 md:gap-12 md:px-10 md:pb-10 md:pt-[72px]">
        <div>
          <p className="mb-3.5 text-xs text-muted-dark md:mb-[18px]">The Portrait Studio Oyo Trusts</p>
          <p className="flex items-center gap-4 font-serif text-[68px] leading-[.92] md:text-[84px] md:leading-[.9]">
            LET&apos;S
            <a href={waLink()} target="_blank" rel="noopener" aria-label="Reserve on WhatsApp"
              className="group hidden h-12 w-[110px] items-center justify-center rounded-full border-[1.5px] border-white transition-colors hover:bg-white md:inline-flex">
              <svg width="28" height="14" viewBox="0 0 28 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="transition-transform duration-300 ease-print group-hover:translate-x-1 group-hover:text-ink"><path d="M0 7h26M20 1l6 6-6 6" /></svg>
            </a>
          </p>
          <p className="font-serif text-[68px] leading-[.92] md:text-[84px] md:leading-[.95]">SHOOT</p>
        </div>
        <div className="grid w-full grid-cols-2 gap-6 text-[13px] md:w-auto md:grid-cols-[repeat(3,minmax(0,140px))] md:gap-8">
          <div>
            <p className="mb-2.5 text-muted-dark md:mb-3.5">Visit</p>
            <address className="not-italic leading-[1.5]">
              <a href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} target="_blank" rel="noopener" className="hover:underline">
                3rd Floor, Kamil Building<br />Tengba, Oyo
              </a><br />8am – 6pm Daily
            </address>
          </div>
          <div>
            <p className="mb-2.5 text-muted-dark md:mb-3.5">Contact</p>
            <p className="leading-[1.5]">
              <a href={waLink()} target="_blank" rel="noopener" className="inline-block py-1 underline-offset-2 hover:underline">WhatsApp</a><br />
              <a href={`tel:${site.phoneE164}`} className="inline-block py-1 underline-offset-2 hover:underline">{site.phoneDisplay}</a>
            </p>
          </div>
          <div>
            <p className="mb-2.5 text-muted-dark md:mb-3.5">Follow</p>
            <p className="leading-[1.5]">
              <a href={site.instagram.url} target="_blank" rel="noopener" className="inline-block py-1 underline-offset-2 hover:underline">Instagram</a><br />
              <a href={site.facebook.url} target="_blank" rel="noopener" className="inline-block py-1 underline-offset-2 hover:underline">Facebook</a>
            </p>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-container px-5 pt-10 md:px-10 md:pb-10 md:pt-0">
        <iframe title="Map to IQ Photography Oyo, Kamil Building, Tengba"
          src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
          loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          className="h-[220px] w-full rounded-photo border-0 grayscale-[.6] md:h-[260px]" />
      </div>
      <p className="mx-5 mt-9 border-t border-ink-line pt-4 text-[11px] text-muted-dark md:mx-auto md:mt-0 md:max-w-container md:px-10 md:py-5 md:text-xs">
        © 2026 IQ Photography Oyo. {site.motto}
      </p>
    </footer>
  );
}
