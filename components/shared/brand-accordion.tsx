import { Minus, Plus } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export type BrandAccordionItem = {
  id: string;
  title: string;
  content: React.ReactNode;
};

type BrandAccordionProps = {
  items: BrandAccordionItem[];
  defaultValue?: string;
  className?: string;
};

export function BrandAccordion({
  items,
  defaultValue,
  className,
}: BrandAccordionProps) {
  return (
    <Accordion
      multiple={false}
      defaultValue={
        defaultValue ? [defaultValue] : items[0] ? [items[0].id] : []
      }
      className={cn("w-full", className)}
    >
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className="rounded-none border-b border-brand-border/60 last:border-b data-[state=open]:rounded-xl data-[state=open]:border-transparent data-[state=open]:bg-brand-gradient"
        >
          <AccordionTrigger className="group items-center gap-4 px-8 py-6 text-left text-xl font-medium leading-normal text-ink-strong hover:no-underline data-[state=open]:pb-3 [&>svg]:hidden">
            <span>{item.title}</span>
            <span
              aria-hidden
              className="flex size-7 shrink-0 items-center justify-center rounded-md bg-brand-gradient text-white group-data-[state=open]:bg-white group-data-[state=open]:bg-none group-data-[state=open]:text-brand"
            >
              <Plus className="size-4 group-data-[state=open]:hidden" />
              <Minus className="hidden size-4 group-data-[state=open]:block" />
            </span>
          </AccordionTrigger>
          <AccordionContent className="px-8 pb-6 text-sm leading-normal text-ink-strong">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
