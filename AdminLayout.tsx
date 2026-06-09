import type { ReactNode } from "react";
import { clearAdminSession } from "./useAdminAuth";

interface AdminLayoutProps {
  children: ReactNode;
  onLogout: () => void;
  currentPath: string;
}

const NAV_ITEMS = [
  { label: "Dashboard", path: "/admin", icon: "▦" },
  { label: "Products", path: "/admin/products", icon: "▤" },
  { label: "Add Product", path: "/admin/products/new", icon: "+" },
];

export default function AdminLayout({ children, onLogout, currentPath }: AdminLayoutProps) {
  function handleLogout() {
    clearAdminSession();
    onLogout();
  }

  return (
    <div className="min-h-screen bg-[#0d1117] flex">
      {/* Sidebar */}
      <aside className="w-56 bg-[#161b22] border-r border-[#30363d] flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="px-4 py-5 border-b border-[#30363d]">
          <div className="text-lg font-extrabold">
            <span className="text-[#FF9900]">Electro</span>
            <span className="text-white">Compare</span>
          </div>
          <div className="text-xs text-gray-500 mt-0.5">Admin Panel</div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-2 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.path || (item.path !== "/admin" && currentPath.startsWith(item.path));
            return (
              <a
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded text-sm transition-colors ${
                  active
                    ? "bg-[#FF9900]/10 text-[#FF9900] font-medium"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="text-base leading-none">{item.icon}</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-4 py-4 border-t border-[#30363d]">
          <div className="text-xs text-gray-500 mb-3">Logged in as <span className="text-gray-300">admin</span></div>
          <button
            onClick={handleLogout}
            className="w-full text-left text-sm text-gray-400 hover:text-red-400 transition-colors flex items-center gap-2"
          >
            <span>&#x2192;</span> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto px-6 py-6">
          {children}
        </div>
      </main>
    </div>
  );
}
