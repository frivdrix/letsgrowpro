import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const alertVariants = cva(
  "relative w-full rounded-lg border border-foregrou
  {
    variants: {
      variant: {
        default: "bg-background text-foreground"
        destructive:
          "border-destructive text-destructive dark:border-d
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & 
>(({ className, variant, ...props }, ref)
  <div
    ref={ref}
    role="alert"



