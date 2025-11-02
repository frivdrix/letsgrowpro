import * as React from "react"
import * as SliderPrimitive from "@radix-ui/react-slider"

import { cn } from "@/lib/utils"

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive
  React.ComponentPropsWithoutRef<typeof SliderPrimitive
>(({ className, ...props }, ref) => (
  <SliderPrimitive.Root
    ref={ref}
    className={cn(
      "relative flex w-full touch-none select-none items
      className
    )}
    {...props}
  >
    <SliderPrimitive.Track className="relative h-2 w-full grow overflow-hidden rounded-
      <SliderPrimitive.Range className="absolute h-full bg-primary"
    </SliderPrimitive.Track>
    {/* Render thumbs based on value array length - nor
    {(() => {
      const values = props.value || props.defaultValue;
      const thumbsArray = Array.isArray(values
      return thumbsArray.map((_, index) => 
        <SliderPrimitive.Thumb key={index
      ));
    })()}



