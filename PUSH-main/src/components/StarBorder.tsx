// @/components/StarBorder.tsx
'use client';
import * as React from 'react';
import './StarBorder.css';
import { cn } from '@/lib/utils';
import { Slot } from '@radix-ui/react-slot';

type StarBorderProps = {
  asChild?: boolean;
  className?: string;
  color?: string;
  speed?: string;
  thickness?: number;
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>;

const StarBorder = React.forwardRef<HTMLElement, StarBorderProps>(
  (
    {
      asChild = false,
      className = '',
      color = 'hsl(var(--primary))',
      speed = '6s',
      thickness = 1,
      children,
      ...rest
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'div';
    return (
      <Comp
        ref={ref}
        className={cn('star-border-container', className)}
        style={
          {
            '--speed': speed,
            padding: `${thickness}px`,
            ...rest.style,
          } as React.CSSProperties
        }
        {...rest}
      >
        <div
          className="border-gradient-bottom"
          style={{
            background: `radial-gradient(circle, ${color} 0%, transparent 40%)`,
          }}
        ></div>
        <div
          className="border-gradient-top"
          style={{
            background: `radial-gradient(circle, ${color} 0%, transparent 40%)`,
          }}
        ></div>
        <div className="inner-content">{children}</div>
      </Comp>
    );
  }
);

StarBorder.displayName = 'StarBorder';

export default StarBorder;
