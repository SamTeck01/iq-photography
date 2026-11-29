import { reviews, site } from "@/lib/site";

export function Reviews() {
  return (
    <section id="reviews" className="mx-auto max-w-container px-5 pt-16 md:px-10 md:pt-[110px]">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-10">
        <h2 className="font-serif text-[38px] leading-[1.05] md:text-5xl">Loved Across<br /><i>Oyo Town</i></h2>
        <p className="text-[13px] font-medium md:text-right">
          <span className="align-middle font-serif text-[40px]">{site.rating.value}</span>&nbsp;&nbsp;From {site.rating.count} Google Reviews
        </p>
      </div>
      <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-[repeat(auto-fit,minmax(260px,1fr))] md:overflow-visible md:px-0">
        {reviews.map((r) => (
          <figure key={r.n} className="flex min-h-[200px] w-[80%] shrink-0 snap-start flex-col justify-between gap-7 rounded-photo bg-soft p-7 md:w-auto">
            <blockquote className="font-serif text-[26px] leading-[1.15]">“{r.q}”</blockquote>
            <figcaption className="text-[13px] font-medium">{r.n}<span className="font-normal text-muted"> · Google review</span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
