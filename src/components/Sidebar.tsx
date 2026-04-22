import { useTheme } from "../context/ThemeContext";
import { MoonIcon, SunIcon } from "./icons";
import logo from "../icons/logo.svg";
import userProfile from "../icons/userProfile.svg";

export function Sidebar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="z-30 flex min-h-18 items-center justify-between bg-(--sidebar) md:min-h-screen md:w-25.75 md:flex-col md:rounded-r-[20px]">
      <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-r-[20px] bg-[linear-gradient(180deg,var(--accent)_0%,var(--accent-hover)_100%)] md:h-25.75 md:w-25.75">
        <div className="absolute inset-x-0 bottom-0 top-1/2 rounded-tl-[20px] bg-white/20" />
        <div className="absolute inset-0 z-1 grid place-items-center">
          <img className="h-7 w-7 md:h-10 md:w-10" src={logo} alt="Logo" />
        </div>
      </div>

      <div className="hidden md:block md:flex-1" />

      <button
        type="button"
        className="mb-4 ml-auto grid h-12 w-12 place-items-center rounded-full text-(--text-muted) transition hover:bg-white/10 hover:text-white focus-visible:bg-white/10 focus-visible:text-white focus-visible:outline-none md:ml-0"
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        onClick={toggleTheme}
      >
        {theme === "light" ? <MoonIcon /> : <SunIcon />}
      </button>

      <div className="grid h-18 w-18 shrink-0 place-items-center border-l border-l-[rgba(126,136,195,0.24)] md:h-22 md:w-25.75 md:border-l-0 md:border-t md:border-t-[rgba(126,136,195,0.24)]">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-linear-to-br from-[#DFE3FA] to-[#7C5DFA] text-[11px] font-bold text-[#141625]">
          <img className="h-7 w-7 md:h-10 md:w-10" src={userProfile} alt="User Profile" />
        </span>
      </div>
    </aside>
  );
}
