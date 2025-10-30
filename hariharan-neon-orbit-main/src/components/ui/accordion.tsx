import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "border-b neon-border-soft accordion-glow rounded-lg transition-all duration-300",
      "hover:neon-glow-blue hover:translate-y-[-2px]",
      "data-[state=open]:neon-border-cyan data-[state=open]:neon-glow",
      "data-[state=open]:bg-gradient-to-br data-[state=open]:from-cyan-500/5 data-[state=open]:to-transparent",
      className
    )}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-4 px-4 font-medium transition-all",
        "text-left text-sm neon-text-soft hover:neon-text-blue",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2",
        "group hover:bg-cyan-500/5 rounded-lg transition-all duration-300",
        "hover:neon-glow [&[data-state=open]>svg]:rotate-180",
        "[&[data-state=open]]:neon-text [&[data-state=open]]:bg-cyan-500/10",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:text-cyan-400 group-hover:neon-glow" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = AccordionPrimitive.Trigger.displayName;

const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn(
      "overflow-hidden text-sm transition-all",
      "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
      "data-[state=open]:neon-glow-soft"
    )}
    {...props}
  >
    <div className={cn("pb-4 pt-0 px-4", className)}>
      <div className="neon-text-soft leading-relaxed transition-colors duration-300 hover:text-cyan-400">
        {children}
      </div>
    </div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = AccordionPrimitive.Content.displayName;

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };