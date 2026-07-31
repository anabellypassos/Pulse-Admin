import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Instale estas libs se ainda não instalou: npm install clsx tailwind-merge
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}