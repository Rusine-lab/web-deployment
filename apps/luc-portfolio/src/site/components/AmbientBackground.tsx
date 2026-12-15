export function AmbientBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#F3EBDD] dark:bg-[#252821] transition-colors duration-200"
      aria-hidden="true"
    >
      {/* Subtle architectural paper column hairlines on desktop */}
      <div className="hidden lg:block mx-auto max-w-[1220px] h-full border-x border-[#DED6C8]/65 dark:border-[#DED6C8]/12" />
    </div>
  );
}
