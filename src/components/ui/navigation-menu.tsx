import * as React from "react"
import * as NavigationMenuPrimitive from 
import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { ChevronDownIcon } from "@radix-ui/react-icons"

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive
>(({ className, children, ...props }, ref
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn(
      "relative z-10 flex max-w-max flex-1 items-center 
      className
    )}
    {...props}
  >
    {children}
    <NavigationMenuViewport />
  </NavigationMenuPrimitive.Root>
))
NavigationMenu.displayName = NavigationMenuPrimitive

const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive
>(({ className, ...props }, ref) => (



