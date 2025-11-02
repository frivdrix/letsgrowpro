import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whi
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:b
        destructive:
          "bg-destructive text-destructive-foreground shadow
        outline:
          "border border-primary/20 text-primary bg-transpar
        secondary:
          "bg-secondary text-secondary-foreground shadow-sm 
        ghost: "bg-transparent text-foreground hover:bg-secondary
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs"
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },



