import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Prefix path aset dengan base URL (GitHub Pages: /Portofolio/). */
export function asset(p: string) {
  return `${import.meta.env.BASE_URL}${p.replace(/^\//, '')}`
}
