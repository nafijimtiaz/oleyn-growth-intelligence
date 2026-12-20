import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Search,
  Target,
  Mail,
  Kanban,
  CalendarCheck,
  BarChart3,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../features/auth/AuthContext";
import { cn } from "../../lib/utils";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Discover", href: "/discover", icon: Search },
  { name: "Companies", href: "/companies", icon: Building2 },
  { name: "Opportunities", href: "/opportunities", icon: Target },
  { name: "Outreach", href: "/outreach", icon: Mail },
  { name: "Pipeline", href: "/pipeline", icon: Kanban },
  { name: "Follow-ups", href: "/follow-ups", icon: CalendarCheck },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
];

export function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[248px] flex-col border-r border-border bg-white">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2.5 px-6 border-b border-border">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <span className="text-sm font-bold text-white">OG</span>
        </div>
        <div>
          <p className="text-sm font-semibold text-main-text leading-tight">
            Oleyn Growth
          </p>
          <p className="text-xs text-muted">Intelligence</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-pale-green text-primary"
                  : "text-muted hover:bg-canvas hover:text-main-text"
              )
            }
          >
            <item.icon className="h-4.5 w-4.5 shrink-0" strokeWidth={1.75} />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* User section */}
      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-pale-green text-sm font-medium text-primary">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-main-text">
              {user?.name}
            </p>
            <p className="truncate text-xs text-muted">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted hover:bg-canvas hover:text-main-text transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </aside>
  );
}