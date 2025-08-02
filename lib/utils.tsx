import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Utility function to merge Tailwind CSS class names conditionally.
 * Combines the flexibility of `clsx` with `tailwind-merge` to resolve class conflicts.
 */
export function cn(...inputs: any[]) {
  return twMerge(clsx(inputs))
}
