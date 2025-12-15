import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({ children, className = '' }: GlassCardProps) {
  return (
    <div
      className={`rounded-lg border border-white/10 ${className}`}
      style={{
        backdropFilter: 'blur(12px)',
        background: 'rgba(0, 0, 0, 0.7)'
      }}
    >
      {children}
    </div>
  );
}
