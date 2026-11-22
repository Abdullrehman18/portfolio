import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const navItems = [
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const label = dark ? "Switch to daylight" : "Switch to night";

  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? "light" : "dark")}
      className="flex size-11 shrink-0 cursor-pointer items-center justify-center"
      title={label}
      aria-label={label}
    >
      {dark ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
    </button>
  );
};

export const Navbar = () => (
  <header className="site-header">
    <a href="#hero" className="flex h-11 shrink-0 items-center gap-3" aria-label="Abdul Rehman, back to top">
      <img src="/logo.png" alt="" width="36" height="36" className="size-8 rounded-full lg:size-9" />
      <span className="hidden font-bold sm:inline">Abdul Rehman</span>
    </a>
    <div className="flex items-center">
      <nav aria-label="Main">
        <ul className="flex">
          {navItems.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                className="flex h-11 items-center px-1.5 text-[0.8125rem] font-semibold underline-offset-4 hover:underline min-[400px]:px-2 sm:px-4 sm:text-base"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <ThemeToggle />
    </div>
  </header>
);
