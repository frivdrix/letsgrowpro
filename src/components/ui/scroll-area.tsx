import * as React from "react"
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area"

import { cn } from "@/lib/utils"

const ScrollArea = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive
>(({ className, children, ...props }, ref
  <ScrollAreaPrimitive.Root
    ref={ref}
    className={cn("relative overflow-hidden"
    {...props}
  >
    <ScrollAreaPrimitive.Viewport className=
      {children}
    </ScrollAreaPrimitive.Viewport>
    <ScrollBar />
    <ScrollAreaPrimitive.Corner />
  </ScrollAreaPrimitive.Root>
))
ScrollArea.displayName = ScrollAreaPrimitive

const ScrollBar = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive
>(({ className, orientation = "vertical", ...props 
  <ScrollAreaPrimitive.ScrollAreaScrollbar



