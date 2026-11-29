export function NotFoundPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-brand-bg px-6 text-center text-brand-text">
      <div>
        <h1 className="text-2xl font-bold">Event not found</h1>
        <p className="mt-2 text-brand-muted">
          Check the link or scan the QR code again.
        </p>
      </div>
    </main>
  );
}
