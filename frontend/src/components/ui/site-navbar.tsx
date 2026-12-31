import { useEffect, useMemo, useState, type ComponentType } from "react";
import {
  Compass,
  CalendarCheck2,
  Github,
  LayoutDashboard,
  LogIn,
  LogOut,
  MessageCircle,
  Menu,
  Moon,
  PlusSquare,
  Search,
  Sun,
  Users,
  X,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useApp } from "@/context/AppContext";
import { useTheme } from "@/context/ThemeContext";
import { isDashboardShellPath } from "@/lib/navigation";
import { getPreferredUserLabel } from "@/lib/user-display";
import { cn } from "@/lib/utils";

type NavItem = {
  to: string;
  label: string;
  icon: ComponentType<{ size?: number; className?: string }>;
};

const sharedLinks: NavItem[] = [
  { to: "/users", label: "Browse Users", icon: Users },
  { to: "/feed", label: "FEED", icon: MessageCircle },
];

const privateLinks: NavItem[] = [
  { to: "/home", label: "Dashboard", icon: LayoutDashboard },
  { to: "/study-planner", label: "Study Planner", icon: CalendarCheck2 },
  { to: "/requests", label: "Requests", icon: Compass },
  { to: "/create-post", label: "Create Post", icon: PlusSquare },
];

export default function SiteNavbar() {
  const { user, logout } = useApp();
  const { theme, toggleTheme } = useTheme();
  const currentUser = user;
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isAuthPage = location.pathname === "/login" || location.pathname === "/register";
  const isDashboardShell = Boolean(currentUser) && isDashboardShellPath(location.pathname);
  const currentUserLabel = getPreferredUserLabel(currentUser);

  const links = useMemo(() => (currentUser ? [...sharedLinks, ...privateLinks] : []), [currentUser]);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  if (isDashboardShell) {
    return (
      <header className="app-header skillflow-topbar">
        <div className="skillflow-topbar-inner">
          <Link to="/" className="topbar-brand"><img src="/logo.svg" alt="" />SkillFlow</Link>
          <div className="header-search">
            <Search size={16} color="var(--text-muted)" />
            <input type="search" placeholder="Search people, skills, and momentum" />
          </div>
          <nav className="topbar-nav" aria-label="Primary navigation">
            <span className="topbar-nav-label">Main</span>
            {[privateLinks[0], privateLinks[1]].map((link) => {
              const Icon = link.icon;
              return <NavLink key={link.to} to={link.to} className={({ isActive }) => cn("topbar-nav-link", isActive && "active")}><Icon size={17} /><span>{link.label}</span></NavLink>;
            })}
            {sharedLinks.map((link) => {
              const Icon = link.icon;
              return <NavLink key={link.to} to={link.to} className={({ isActive }) => cn("topbar-nav-link", isActive && "active")}><Icon size={17} /><span>{link.label}</span></NavLink>;
            })}
          </nav>
          <div className="topbar-profile-actions">
            <a href="https://github.com/harsh-027/SKILLFLOW" target="_blank" rel="noreferrer" className="btn-ghost topbar-theme-toggle" aria-label="SkillFlow on GitHub" title="SkillFlow on GitHub"><Github size={16} /></a>
            <button type="button" onClick={toggleTheme} className="btn-ghost topbar-theme-toggle" aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"} title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button type="button" onClick={() => void logout()} className="btn-ghost topbar-logout" aria-label="Logout" title="Logout"><LogOut size={16} /></button>
            <button type="button" onClick={() => setOpen((prev) => !prev)} className="btn-ghost topbar-menu" aria-label="Toggle navigation"><Menu size={18} /></button>
          </div>
        </div>
        {open ? (
          <nav className="topbar-mobile-nav" aria-label="Mobile navigation">
            {[...privateLinks, ...sharedLinks].map((link) => {
              const Icon = link.icon;
              return <NavLink key={link.to} to={link.to} className={({ isActive }) => cn("topbar-nav-link", isActive && "active")}><Icon size={17} /><span>{link.label}</span></NavLink>;
            })}
          </nav>
        ) : null}
      </header>
    );
  }

  return (
    <header className="landing-navbar">
      <Link to="/" className="landing-brand">
        <span className="landing-brand-copy">
          <span className="landing-brand-name">SkillFlow</span>
          <span className="landing-brand-sub">Focused learning, steady growth</span>
        </span>
      </Link>

      <div className="landing-navbar-actions">
        <a href="https://github.com/harsh-027/SKILLFLOW" target="_blank" rel="noreferrer" className="btn-ghost" aria-label="SkillFlow on GitHub" title="SkillFlow on GitHub"><Github size={18} /></a>
        {!isAuthPage && links.length > 0 ? (
          <div className="landing-nav-links hidden md:flex">
            {links.map((link) => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cn("landing-nav-link", isActive && "active")
                  }
                >
                  <Icon size={16} />
                  {link.label}
                </NavLink>
              );
            })}
          </div>
        ) : null}

        {currentUser ? (
          <div className="landing-auth-actions">
            <Link to="/home" className="btn-red">
              Open workspace
            </Link>
            <Link
              to={`/profile/${currentUser._id}`}
              className="landing-user-state"
              title={currentUserLabel || "View profile"}
            >
              <span>{currentUserLabel}</span>
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="btn-red btn-icon-only"
              aria-label="Logout"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <div className="landing-auth-actions">
            <Link to="/" state={{ authModal: "register" }} className="btn-outline-red">Get Started</Link>
            <Link to="/" state={{ authModal: "login" }} className="btn-red" style={{ padding: "8px 16px" }}>
              <LogIn size={16} />
              Sign In
            </Link>
          </div>
        )}

        <button onClick={() => setOpen((prev) => !prev)} className="btn-ghost landing-menu-toggle md:hidden">
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>
    </header>
  );
}
