import * as React from "react"

import { cn } from "@/lib/utils"

const Input = React.forwardRef<HTMLInputElement
  ({ className, type, ...props }, ref) => 
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md border border-foregro
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
