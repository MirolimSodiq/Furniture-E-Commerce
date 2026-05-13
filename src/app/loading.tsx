export default function Loading() {
  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-[100]">
      <div className="text-center">
        <div className="inline-flex items-center gap-1 mb-4">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-foreground/20 animate-pulse"
              style={{
                animationDelay: `${i * 200}ms`,
              }}
            />
          ))}
        </div>
        <p className="text-sm text-muted-foreground">Yuklanmoqda...</p>
      </div>
    </div>
  );
}
