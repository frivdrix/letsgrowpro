import * as React from "react"
import * as ToastPrimitives from "@radix-ui/react-toast"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Cross2Icon } from "@radix-ui/react-icons"

const ToastProvider = ToastPrimitives.Provider

const ToastViewport = React.forwardRef<
  React.ElementRef<typeof ToastPrimitives
  React.ComponentPropsWithoutRef<typeof ToastPrimitives
>(({ className, ...props }, ref) => (
  <ToastPrimitives.Viewport
    ref={ref}
    className={cn(
      "fixed top-0 z-[100] flex max-h-screen w-full flex
      className
    )}
    {...props}
  />
))
ToastViewport.displayName = ToastPrimitives

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full it
  {
    variants: {
      variant: {



