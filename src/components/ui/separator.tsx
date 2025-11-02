import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const separatorVariants = cva("shrink-0", 
  variants: {
    variant: {
      default: "bg-foreground/15",
      primary: "bg-primary/30",
      secondary: "bg-secondary/15",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

interface SeparatorProps
  extends React.ComponentPropsWithoutRef<
    VariantProps<typeof separatorVariants> 

const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive
  SeparatorProps
>(
  (



