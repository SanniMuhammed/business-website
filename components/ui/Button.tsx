import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline';
  size: 'sm' | 'md' | 'lg';
  href?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const Button = ({
  variant,
  size,
  href,
  children,
  className,
  onClick,
  type,
  disabled,
}: ButtonProps) => {
  const classes = cn(
    'inline-flex justify-center items-center gap-2 font-medium',
    {
      'bg-[#6366f1] text-white hover:bg-[#4f4fee]': variant === 'primary',
      'bg-gray-100 text-gray-900': variant === 'secondary',
      'border border-[#6366f1] text-[#6366f1] hover:bg-[#6366f1] hover:text-white':
        variant === 'outline',
    },
    {
      'px-2.5 py-1.5 text-xs': size === 'sm',
      'px-3 py-2 text-sm': size === 'md',
      'px-4 py-2.5 text-base': size === 'lg',
    },
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
};

export default Button;