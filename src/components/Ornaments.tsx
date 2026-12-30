export function FloralCorners() {
  return (
    <>
      <span className="pointer-events-none absolute left-2 top-2 h-16 w-16 rounded-tl-3xl border-l border-t border-[#c9a36a]/70" />
      <span className="pointer-events-none absolute right-2 top-2 h-16 w-16 rounded-tr-3xl border-r border-t border-[#c9a36a]/70" />
      <span className="pointer-events-none absolute bottom-2 left-2 h-16 w-16 rounded-bl-3xl border-b border-l border-[#c9a36a]/70" />
      <span className="pointer-events-none absolute bottom-2 right-2 h-16 w-16 rounded-br-3xl border-b border-r border-[#c9a36a]/70" />
    </>
  );
}

export function Divider() {
  return (
    <div className="my-3 flex items-center gap-3">
      <div className="gold-line flex-1" />
      <span className="text-[#c9a36a]">❀</span>
      <div className="gold-line flex-1" />
    </div>
  );
}
