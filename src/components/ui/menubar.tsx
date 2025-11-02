import * as React from "react"
import * as MenubarPrimitive from "@radix-ui/react-menubar"
import { cn } from "@/lib/utils"
import { CheckIcon, ChevronRightIcon, DotFilledIcon

function MenubarMenu({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive
  return <MenubarPrimitive.Menu {...props
}

function MenubarGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive
  return <MenubarPrimitive.Group {...props
}

function MenubarPortal({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive
  return <MenubarPrimitive.Portal {...props
}

function MenubarRadioGroup({
  ...props
}: React.ComponentProps<typeof MenubarPrimitive
  return <MenubarPrimitive.RadioGroup {...props
}



