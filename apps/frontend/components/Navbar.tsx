import ThemeToggle from "@/components/Themetoggle";

export default function Navbar() {
  return (
    <header className="h-14 flex items-center justify-between px-4 border-b border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-900/80 backdrop-blur">
      <div className="font-semibold">HFT Exchange</div>
      <ThemeToggle />
    </header>
  );
}
