import type { ElementType, ReactNode } from 'react';

interface GoldTextProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

export function GoldText({
  as: Component = 'span',
  className = '',
  children,
}: GoldTextProps) {
  return (
    <Component className={`gold-text-gradient inline-block ${className}`}>
      {children}
    </Component>
  );
}
