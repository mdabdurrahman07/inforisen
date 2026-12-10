import { SectionTag } from "@/components/shared/section-tag";
import { Sparkles } from "@/components/shared/sparkles";
import { cn } from "@/lib/utils";

export function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="text-brand">{children}</span>;
}

type SectionHeadingProps = {
  tag: string;
  title: React.ReactNode; // wrap the orange part in <Highlight>
  description?: React.ReactNode;
  align?: "center" | "left";
  as?: "h1" | "h2" | "h3";
  titleId?: string;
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
  titleId,
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        centered
          ? "mx-auto max-w-[885px] items-center text-center"
          : "items-start text-left",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-col gap-2",
          centered ? "items-center" : "items-start",
        )}
      >
        <Sparkles />
        <SectionTag>{tag}</SectionTag>
      </div>

      <Heading
        id={titleId}
        className={cn(
          "font-heading text-2xl leading-[1.4] text-ink-strong sm:text-[28px]",
          titleClassName,
        )}
      >
        {title}
      </Heading>

      {description ? (
        <p
          className={cn(
            "mt-2 max-w-[800px] text-sm leading-normal text-ink-body",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}