import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive
>(({ className, value, ...props }, ref) => 
  <ProgressPrimitive.Root
    ref={ref}
    className={cn(
      "relative h-2 w-full overflow-hidden rounded-full 
      className
    )}
    {...props}
  >
    <ProgressPrimitive.Indicator
      className="h-full w-full rounded-full flex-1 bg-primary tran
      style={{ transform: `translateX(-${
    />
  </ProgressPrimitive.Root>
))
Progress.displayName = ProgressPrimitive.

export { Progress }
