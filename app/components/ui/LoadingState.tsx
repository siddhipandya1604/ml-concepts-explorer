export function LoadingState({ message = "Loading data…" }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center glass-panel p-12 py-20">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-700 border-t-blue-500" />
      <p className="mt-4 text-sm text-slate-400 font-medium">{message}</p>
    </div>
  );
}
