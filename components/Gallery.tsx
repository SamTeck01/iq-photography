import Image from "next/image";
import { thumbs } from "@/lib/site";
import { Develop } from "./Develop";

export function Gallery() {
  return (
    <section id="collections" className="scroll-mt-4 mx-auto max-w-container px-5 py-16 md:px-10 md:py-24">
      <div className="flex flex-col md:grid md:grid-cols-2 md:items-start md:gap-8">
        <div className="contents md:block">
          <h2 className="mb-2.5 font-serif text-[38px] leading-[1.05] md:mb-8 md:text-5xl">
            Every Look Deserves<br />A <i>Masterpiece</i>
          </h2>
          <ul aria-label="Recent sessions"
            className="no-scrollbar order-last -mx-5 mt-2 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 md:order-none md:mx-0 md:mt-0 md:grid md:grid-cols-5 md:gap-2.5 md:overflow-visible md:px-0">
            {thumbs.map((t) => (
              <li key={t.src} className="relative h-[104px] w-[86px] shrink-0 snap-start overflow-hidden rounded-thumb md:h-[130px] md:w-auto">
                <Image src={t.src} alt={t.alt} fill sizes="(min-width:768px) 120px, 86px" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
        <div className="contents md:flex md:flex-col md:items-end md:gap-4 md:pt-2">
          <p className="mb-[22px] max-w-[220px] text-[13px] font-medium leading-[1.45] text-muted md:mb-0 md:text-right md:text-ink">
            A Glimpse Of Recent Sessions From Our Oyo Studio.
          </p>
          <Develop className="h-[420px] w-full rounded-photo md:h-[440px] md:max-w-[360px]">
            <Image src="/photos/floral-moon-set.jpg" alt="Floral gown on the moon set" fill sizes="(min-width:768px) 360px, 100vw" className="object-cover" />
          </Develop>
        </div>
      </div>
    </section>
  );
}
