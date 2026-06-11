interface Props {
  message: string;
}

export function ErrorState({ message }: Props) {
  return (
    <div className="glass-panel border-l-4 border-l-red-500 bg-red-950/10 p-6">
      <p className="font-semibold text-red-400">Error Loading Data</p>
      <p className="mt-1 text-sm text-slate-300">{message}</p>
      <p className="mt-4 text-xs text-slate-500 leading-relaxed border-t border-white/5 pt-3">
        Ensure the Python data pipeline has generated the static JSON files by running:
        <br />
        <code className="mt-2 inline-block rounded bg-black/40 px-2.5 py-1 font-mono text-slate-300 border border-white/5">
          python data-pipeline/artifacts/generator.py
        </code>
      </p>
    </div>
  );
}
