import * as React from "react"
import * as HoverCardPrimitive from "@radix-ui/react-hover-card"

import { cn } from "@/lib/utils"

const HoverCard = HoverCardPrimitive.Root

const HoverCardTrigger = HoverCardPrimitive

const HoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive
>(({ className, align = "center", sideOffset = 
  <HoverCardPrimitive.Content
    ref={ref}
    align={align}
    sideOffset={sideOffset}
    className={cn(
      "z-50 w-64 rounded-md border border-foreground/10 
      className
    )}
    {...props}
  />
))
HoverCardContent.displayName = HoverCardPrimitive

export { HoverCard, HoverCardTrigger, HoverCardContent
