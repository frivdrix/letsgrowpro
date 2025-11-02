import * as React from "react"
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group"
import { type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { toggleVariants } from "@/components/ui/toggle"

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants>
>({
  size: "default",
  variant: "default",
})

const ToggleGroup = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive
    VariantProps<typeof toggleVariants>
>(({ className, variant, size, children, ...props 
  <ToggleGroupPrimitive.Root
    ref={ref}
    className={cn("flex items-center justify-center gap-1"
    {...props}
  >
    <ToggleGroupContext.Provider value={{
      {children}
    </ToggleGroupContext.Provider>
  </ToggleGroupPrimitive.Root>



