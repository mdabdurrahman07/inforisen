import { cn } from "@/lib/utils";
import { Sparkles } from "@/components/shared/sparkles";
import { SectionTag } from "@/components/shared/section-tag";

export function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="text-brand">{children}</span>;
}

type SectionHeadingProps = {
  tag: string;
  title: React.ReactNode; // wrap the orange part in <Highlight>
  description?: React.ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2" | "h3";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function SectionHeading({
  tag,
  title,
  description,
  align = "center",
  as: Heading = "h2",
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered ? "mx-auto max-w-[885px] items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-2", centered ? "items-center" : "items-start")}>
        <Sparkles />
        <SectionTag>{tag}</SectionTag>
      </div>

      <Heading
        className={cn(
          "font-heading text-2xl leading-tight text-ink-strong sm:text-3xl lg:text-[32px]",
          titleClassName,
        )}
      >
        {title}
      </Heading>

      {description ? (
        <p
          className={cn(
            "text-sm leading-relaxed text-ink-body sm:text-base",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}