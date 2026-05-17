export default function Window({ children, title, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-card-alt ${className}`}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/50" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/50" />
        {title && <span className="ml-2 text-[11px] text-gray-500">{title}</span>}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}
