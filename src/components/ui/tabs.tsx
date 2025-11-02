import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"

import { cn } from "@/lib/utils"

const Tabs = TabsPrimitive.Root

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List
  React.ComponentPropsWithoutRef<typeof TabsPrimitive
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-11 items-center justify-center roun
      className
    )}
    {...props}
  />
))
TabsList.displayName = TabsPrimitive.List

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger
  React.ComponentPropsWithoutRef<typeof TabsPrimitive
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}



