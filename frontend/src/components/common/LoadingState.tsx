export function LoadingState({ message = 'Loading fresh items...' }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-cream border-t-orange" />
      <p className="mt-4 text-sm font-medium text-brown-light">{message}</p>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-brown/10 bg-white p-4 shadow-sm animate-pulse">
      <div className="aspect-4/3 w-full rounded-xl bg-cream" />
      <div className="mt-4 h-4 w-1/3 rounded bg-cream" />
      <div className="mt-2 h-5 w-3/4 rounded bg-cream" />
      <div className="mt-4 h-9 w-full rounded-xl bg-cream" />
    </div>
  );
}
