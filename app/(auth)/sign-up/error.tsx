"use client"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="animate-fade-in flex flex-col items-center gap-4 px-6">
      <p className="text-destructive text-sm">{error.message}</p>
      <button
        onClick={reset}
        className="cursor-pointer text-sm underline underline-offset-4 hover:text-primary"
      >
        Try again
      </button>
    </div>
  )
}
