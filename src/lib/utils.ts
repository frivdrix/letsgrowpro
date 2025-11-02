// This file is needed by Shadcn/UI for utility fu
import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[
  return twMerge(clsx(inputs))
}
