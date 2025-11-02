import * as React from "react"
import { DayPicker } from "react-day-picker"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import { ChevronLeftIcon, ChevronRightIcon

export type CalendarProps = React.ComponentProps

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3 bg-background w-fit"
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center"
        caption_label: "text-sm font-medium"
        nav: "space-x-1 flex items-center"
        nav_button: cn(
          buttonVariants({ variant: "ghost"
          "h-7 w-7"



