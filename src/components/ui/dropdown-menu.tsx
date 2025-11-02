import * as React from "react"
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu"
import { cn } from "@/lib/utils"
import { CheckIcon, ChevronRightIcon, DotFilledIcon

const DropdownMenu = DropdownMenuPrimitive

const DropdownMenuTrigger = DropdownMenuPrimitive

const DropdownMenuGroup = DropdownMenuPrimitive

const DropdownMenuPortal = DropdownMenuPrimitive

const DropdownMenuSub = DropdownMenuPrimitive

const DropdownMenuRadioGroup = DropdownMenuPrimitive

const DropdownMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof DropdownMenuPrimitive
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive
    inset?: boolean
  }
>(({ className, inset, children, ...props 
  <DropdownMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex cursor-default select-none items-center gap-
      inset && "pl-8",



