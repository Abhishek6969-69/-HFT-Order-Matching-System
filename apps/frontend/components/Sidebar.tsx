const items = [
  { label: "Dashboard", href: "#" },
  { label: "Markets", href: "#" },
  { label: "Orders", href: "#" },
  { label: "Portfolio", href: "#" },
  { label: "Settings", href: "#" }
];

export default function Sidebar() {
  return (
    <aside className="h-full border-r border-black/10 dark:border-white/10 bg-white dark:bg-neutral-950 p-3">
      <nav className="space-y-1">
        {items.map((it) => (
          <a
            key={it.label}
            href={it.href}
            className="block px-3 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 text-sm"
          >
            {it.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
