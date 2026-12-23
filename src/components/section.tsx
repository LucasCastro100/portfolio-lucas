import { SplitTitle } from "./ui/split-title";

export function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">{children}</div>
    </section>
  );
}

export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 max-w-2xl sm:mb-16">
      <SplitTitle
        as="h2"
        inView
        text={title}
        className="font-display text-[clamp(min(2.4rem,10vw),6vw,4.25rem)] leading-[0.95]"
      />
      {description ? (
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
