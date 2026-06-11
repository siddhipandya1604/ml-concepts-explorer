import { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
}

export function Explainer({ title, children }: Props) {
  return (
    <div className="glass-panel p-6 border-l-4 border-l-blue-500 bg-gradient-to-r from-blue-500/5 to-transparent">
      <h3 className="mb-2 text-lg font-heading font-semibold text-slate-100">{title}</h3>
      <div className="text-slate-400 leading-relaxed text-sm">{children}</div>
    </div>
  );
}
