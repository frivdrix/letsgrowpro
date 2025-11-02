import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foregr
        secondary:
          "border-transparent bg-secondary text-secondary-fo
        destructive:
          "border-transparent bg-destructive text-destructiv
        outline: "border-primary text-primary"
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement
  VariantProps<typeof badgeVariants> { }



