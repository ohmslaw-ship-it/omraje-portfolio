import Reveal from "@/components/Reveal";
import { howIWork } from "@/content/site";

export default function HowIWork() {
  return (
    <section
      aria-labelledby="how-i-work-heading"
      className="border-b border-line py-[var(--spacing-section)]"
    >
      <div className="content-wrap">
        <Reveal>
          <h2
            id="how-i-work-heading"
            className="mb-12 text-[clamp(1.75rem,3vw,2.25rem)] font-semibold text-ink"
          >
            How I work
          </h2>
        </Reveal>
        <Reveal
          stagger={0.1}
          className="grid gap-10 md:grid-cols-3 md:gap-12"
        >
          {howIWork.map((column) => (
            <div key={column.title} className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold text-ink">{column.title}</h3>
              <p className="text-muted">{column.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}