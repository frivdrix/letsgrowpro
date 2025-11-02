import * as React from "react"
import * as AvatarPrimitive from "@radix-ui/react-avatar"

import { cn } from "@/lib/utils"

const Avatar = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex h-10 w-10 shrink-0 overflow-hidden 
      className
    )}
    {...props}
  />
))
Avatar.displayName = AvatarPrimitive.Root

const AvatarImage = React.forwardRef<
  React.ElementRef<typeof AvatarPrimitive
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive
>(({ className, ...props }, ref) => (
  <AvatarPrimitive.Image
    ref={ref}
    className={cn("aspect-square h-full w-full"
    {...props}



