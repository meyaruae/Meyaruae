import React from 'react';
import { useInView } from '../hooks/useInView';
import { cn } from '../lib/utils';

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  variant?: 'up' | 'fade' | 'left' | 'right' | 'scale';
  delay?: number;
};

const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  variant = 'up',
  delay = 0,
}) => {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={cn('reveal', `reveal-${variant}`, isInView && 'reveal-in', className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default Reveal;
