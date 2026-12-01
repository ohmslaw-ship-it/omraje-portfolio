import Reveal from "@/components/Reveal";
import { howIWork } from "@/content/site";

export default function HowIWork() {
  return (
    <section
      aria-labelledby="how-i-work-heading"
      className="border-b border-hair py-20 sm:py-28"
    >
      <div className="content-wrap">
        <Reveal>
          <h2
            id="how-i-work-heading"
            className="mb-10 text-[1.95rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink md:mb-14 md:text-[2.25rem]"
          >
            How I work
          </h2>
        </Reveal>
        <Reveal
          stagger={0.1}
          className="grid grid-cols-1 gap-9 md:grid-cols-3 md:gap-12"
        >
          {howIWork.map((column) => (
            <div key={column.title} className="border-t border-line pt-[22px]">
              <h3 className="text-[18.7px] font-semibold tracking-[-0.01em] text-ink">
                {column.title}
              </h3>
              <p className="mt-3 text-[16.3px] leading-[1.65] text-muted md:max-w-[357px]">
                {column.body}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}