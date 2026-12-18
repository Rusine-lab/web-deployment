export function AmbientBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F6F6F3] dark:bg-[#0D0E0D] transition-colors duration-200"
      aria-hidden="true"
    >
      <div className="hidden lg:block mx-auto max-w-[1220px] h-full border-x border-[#E4E4DF]/75 dark:border-[#242622]" />
    </div>
  );
}
