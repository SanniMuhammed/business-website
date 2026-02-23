import { cn } from '@/lib/utils';

export type CardProps = {
  variant: 'default' | 'elevated' | 'bordered';
  children: React.ReactNode;
  className?: string;
};

export default function Card({ variant, children, className }: CardProps) {
  const classes = cn(
    'bg-white',
    {
      'shadow-sm': variant === 'default',
      'shadow-md': variant === 'elevated',
      'border border-gray-200 hover:border-[#6366f1]': variant === 'bordered',
      'hover:shadow-lg transition-shadow duration-200': variant === 'elevated',
    },
    className
  );

  return <div className={classes}>{children}</div>;
}