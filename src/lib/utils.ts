import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Combines and merges CSS class names using clsx and tailwind-merge
 * @param inputs - Variable number of class values (strings, objects, arrays, etc.)
 * @returns A merged string of CSS classes with Tailwind conflicts resolved
 *
 * @example
 * cn("px-2 py-1", "px-4") // "py-1 px-4" (px-2 is overridden by px-4)
 * cn("text-red-500", { "text-blue-500": true }) // "text-blue-500"
 * cn("bg-white", ["text-black", { "font-bold": true }]) // "bg-white text-black font-bold"
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
