export function NotFoundPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-brand-bg px-6 text-center text-brand-text">
      <div>
        <h1 className="text-2xl font-bold">This event link isn’t active</h1>
        <p className="mt-2 text-brand-muted">
          Scan the QR code on the screen again, or check the link.
        </p>
      </div>
    </main>
  );
}
