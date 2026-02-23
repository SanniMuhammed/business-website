import clsx from 'clsx';
import { merge } from 'tailwind-merge';
import { format } from 'date-fns';

export function cn(...classes: string[]) {
  return merge(clsx(classes));
}

export function formatDate(date: Date): string {
  return format(date, 'MMMM dd, yyyy');
}

export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D+/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) {
    return str;
  }
  return str.substring(0, length) + '...';
}

export function slugify(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}