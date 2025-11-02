import * as CollapsiblePrimitive from "@radix-ui/react-collapsible"
import { cn } from "@/lib/utils"
import React from "react"

const Collapsible = CollapsiblePrimitive.

const CollapsibleTrigger = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive
>(({ className, ...props }, ref) => (
  <CollapsiblePrimitive.CollapsibleTrigger
    className={cn(
      "flex items-center justify-center w-full px-4 py-5
      "text-primary-foreground bg-primary hover:bg-prima
      className
    )}
    {...props}
    ref={ref}
  />
))
CollapsibleTrigger.displayName = "CollapsibleTrigger"

const CollapsibleContent = React.forwardRef<
  React.ElementRef<typeof CollapsiblePrimitive
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive
>(({ className, ...props }, ref) => (
  <CollapsiblePrimitive.CollapsibleContent
    className={cn(



