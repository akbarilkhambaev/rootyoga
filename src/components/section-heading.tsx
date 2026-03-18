import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  text,
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <p className="editorial-kicker mb-4">{eyebrow}</p>
      ) : null}
      <h2 className="text-balance font-serif text-4xl leading-[0.96] text-foreground sm:text-5xl lg:text-[3.7rem]">{title}</h2>
      {text ? <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{text}</p> : null}
    </div>
  );
}