import Image from "next/image";
import { Develop } from "./Develop";

export function Studio() {
  return (
    <section id="about" className="scroll-mt-4 bg-soft">
      <div className="mx-auto max-w-container px-5 py-14 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,1fr)] md:items-start md:gap-10 md:px-10 md:pb-24 md:pt-[72px]">
        <div className="mb-5 md:mb-0">
          <h2 className="font-serif text-[34px]">The Studio</h2>
          <p className="mt-4 hidden max-w-[260px] text-sm font-medium leading-[1.55] text-muted md:block">
            3rd Floor, Kamil Building, Tengba, Oyo. Open 8am – 6pm Daily.
          </p>
        </div>
        <Develop className="h-[380px] rounded-photo md:h-[460px]">
          <Image src="/photos/white-arch-gown.jpg" alt="Woman in white gown under the studio arch" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
        </Develop>
        <div className="mt-4 flex items-end gap-3.5 md:mt-0 md:block md:max-w-[200px] md:justify-self-end">
          <div className="relative h-[140px] w-[120px] shrink-0 overflow-hidden rounded-xl md:h-[200px] md:w-[200px]">
            <Image src="/photos/hijab-portrait.jpg" alt="Portrait in brown hijab" fill sizes="200px" className="object-cover" />
          </div>
          <p className="text-sm font-medium leading-[1.45] md:mt-3.5">
            Every Session Is Lit, Styled And Retouched By Hand, So Each Frame Feels Like A Magazine Cover.
          </p>
        </div>
      </div>
    </section>
  );
}
