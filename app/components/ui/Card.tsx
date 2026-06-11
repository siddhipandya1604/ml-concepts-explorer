import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: Props) {
  return (
    <div className={`glass-panel p-6 ${className}`}>
      {children}
    </div>
  );
}