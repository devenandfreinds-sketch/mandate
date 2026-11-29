import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/findings", label: "Findings & Research" },
  { to: "/governance-models", label: "Governance Models" },
  { to: "/research", label: "Research Map" },
  { to: "/data-catalog", label: "Data Catalog" },
  { to: "/listen", label: "Listen" },
];

export function NavBar() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
          <img src="/logo.png" alt="Mandate" className="h-7 w-auto invert dark:invert-0" />
        </NavLink>
        {/* On narrow screens the links scroll sideways instead of wrapping or overflowing the page. */}
        <nav className="flex min-w-0 items-center gap-1 overflow-x-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="ml-2 shrink-0">
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
