export default function LoadingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-2 py-8 bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <div className="w-full max-w-md mx-auto flex flex-col items-center gap-8 animate-pulse">
        <div className="glass rounded-xl shadow-lg p-8 w-full text-center">
          <div className="h-8 w-32 bg-blue-200 dark:bg-blue-900 rounded mb-4 mx-auto" />
          <div className="h-4 w-48 bg-muted-foreground/20 rounded mb-2 mx-auto" />
          <div className="h-4 w-40 bg-muted-foreground/20 rounded mb-6 mx-auto" />
          <div className="h-10 w-40 bg-blue-300/40 dark:bg-blue-800/40 rounded mx-auto" />
        </div>
        <div className="h-4 w-24 bg-gray-200 dark:bg-gray-800 rounded mt-4" />
      </div>
    </main>
  );
}