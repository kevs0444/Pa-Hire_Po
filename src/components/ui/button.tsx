import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'civic-touch-target inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg text-xs font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-offset-1',
  {
    variants: {
      variant: {
        default:
          'bg-[#0a66c2] text-white hover:bg-[#004182] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white shadow-xs',
        secondary:
          'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-400 dark:border-zinc-700/80 dark:bg-[#1e1e22] dark:text-zinc-200 dark:hover:bg-zinc-800 dark:hover:border-zinc-600 font-medium',
        outline:
          'border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground font-medium',
        ghost:
          'bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground font-medium',
        link:
          'text-[#0a66c2] underline-offset-4 hover:underline dark:text-zinc-200 px-0 py-0 h-auto',
      },
      size: {
        default: 'h-8 px-3.5 py-2',
        sm: 'h-7 px-2.5 py-1.5',
        lg: 'h-9 px-4 py-2 text-sm',
        icon: 'h-8 w-8 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
