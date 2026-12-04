import { SectionHeading } from "@/components/ui/SectionHeading";
import { familyQuote } from "@/data/reviews";

export function FamilySection() {
  return (
    <section id="famiglia" aria-labelledby="famiglia-title" className="pt-12 pb-20 md:pt-16 md:pb-28">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              id="famiglia-title"
              eyebrow="La famiglia Bosetti"
              title="Chi prende le misure è chi costruisce e monta."
              lead="Marco, il figlio Leonardo e tutta la squadra. Il tuo lavoro lo seguiamo noi, dal sopralluogo all'ultima regolazione."
            />
          </div>

          <figure className="lg:col-span-5 border-l-2 border-key pl-6">
            <blockquote className="font-display font-bold text-2xl md:text-[1.75rem] leading-snug [font-stretch:108%]">
              &ldquo;{familyQuote.text}&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-[0.9375rem] text-ink-2">
              {familyQuote.author}, recensione su Google
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
