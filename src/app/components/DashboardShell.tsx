import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  Bell,
  CalendarDays,
  ChevronsLeft,
  ChevronsRight,
  CreditCard,
  Home,
  Landmark,
  LineChart,
  LogOut,
  ChevronDown,
  Search,
  Settings,
  UserCircle2,
  Users,
} from "lucide-react";
import imgLogo from "figma:asset/80042dd9e76876735efd1840764b2089f1e0a60a.png";
import imgLogoIcon from "figma:asset/e7a77425712d63ca597d3a5c3e8c643408939259.png";

const sideLinks = [
  { label: "Overview", path: "/dashboard", icon: <Home className="w-4 h-4" /> },
  {
    label: "Savings Groups",
    path: "/dashboard/savings-groups",
    icon: <Users className="w-4 h-4" />,
  },
  {
    label: "Transactions",
    path: "/dashboard/transactions",
    icon: <CreditCard className="w-4 h-4" />,
  },
  {
    label: "Governance",
    path: "/dashboard/governance",
    icon: <Landmark className="w-4 h-4" />,
  },
  {
    label: "Reports",
    path: "/dashboard/reports",
    icon: <LineChart className="w-4 h-4" />,
  },
  {
    label: "Settings",
    path: "/dashboard/settings",
    icon: <Settings className="w-4 h-4" />,
  },
];

const notifications = [
  {
    title: "Payout milestone reached",
    text: "SME Growth Syndicate hit 84% cycle completion.",
    to: "/dashboard/reports",
  },
  {
    title: "Vote closing soon",
    text: "Women Founders Hub governance vote ends in 3h.",
    to: "/dashboard/governance",
  },
  {
    title: "Contribution reminder",
    text: "4 members are pending contribution for this week.",
    to: "/dashboard/savings-groups",
  },
];

type DashboardShellProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export function DashboardShell({ title, subtitle, children }: DashboardShellProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const notificationRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;

      if (notificationRef.current && !notificationRef.current.contains(target)) {
        setIsNotificationsOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setIsProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  useEffect(() => {
    setIsNotificationsOpen(false);
    setIsProfileOpen(false);
  }, [location.pathname]);

  return (
    <div className="h-screen w-full bg-[#f8fafc] overflow-hidden" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <div className="w-full h-full">
        <aside
          className={`hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:flex-col relative z-40 bg-[#011821] text-white py-6 border-r border-white/5 overflow-y-hidden overflow-x-visible hide-scrollbar transition-all duration-300 ${
            isSidebarCollapsed ? "lg:w-[88px] px-3" : "lg:w-[18%] px-5"
          }`}
        >
          <button
            type="button"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            className="absolute right-[-18px] top-6 z-30 w-9 h-9 rounded-full border border-[#d8e2ee] bg-white text-[#475569] shadow-md flex items-center justify-center cursor-pointer transition-all duration-250 ease-out hover:scale-110 hover:bg-gradient-to-br hover:from-[#119c8f] hover:to-[#0e857a] hover:text-white hover:border-[#0e857a] hover:shadow-[0_10px_24px_rgba(17,156,143,0.35)] active:scale-95"
            aria-label="Toggle sidebar"
          >
            {isSidebarCollapsed ? (
              <ChevronsRight className="w-4 h-4" />
            ) : (
              <ChevronsLeft className="w-4 h-4" />
            )}
          </button>

          <div className={`flex items-center mb-8 ${isSidebarCollapsed ? "justify-center" : ""}`}>
            <Link to="/" className="flex items-center">
              <img
                src={imgLogo}
                alt="PardnaFi"
                className={`h-9 object-contain transition-all duration-300 ${
                  isSidebarCollapsed ? "w-0 opacity-0 overflow-hidden" : "w-auto opacity-100"
                }`}
              />
              {isSidebarCollapsed ? (
                <img src={imgLogoIcon} alt="PardnaFi mark" className="h-9 w-9 object-contain" />
              ) : null}
            </Link>
          </div>

          <nav className="space-y-1">
            {sideLinks.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path === "/dashboard" && location.pathname === "/dashboard");

              return (
                <Link
                  key={item.label}
                  to={item.path}
                  aria-label={item.label}
                  className={`w-full flex items-center px-3 py-3 rounded-xl text-left text-[14px] transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#119c8f] text-white"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  } ${isSidebarCollapsed ? "justify-center relative group" : "gap-3"}`}
                >
                  {item.icon}
                  {!isSidebarCollapsed ? item.label : null}
                  {isSidebarCollapsed ? (
                    <span
                      className="pointer-events-none absolute left-[calc(100%+12px)] top-1/2 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-lg border border-white/15 bg-[#0d1112] px-3 py-1.5 text-[13px] font-medium text-white opacity-0 invisible shadow-[0_12px_26px_rgba(1,24,33,0.35)] z-[60] transition-all duration-200 ease-out group-hover:opacity-100 group-hover:visible group-hover:translate-x-0"
                      role="tooltip"
                    >
                      {item.label}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className={`mt-auto rounded-2xl bg-white/8 border border-white/10 p-4 transition-all ${isSidebarCollapsed ? "px-2 py-3" : ""}`}>
            <p className={`text-[12px] uppercase tracking-wider text-white/70 ${isSidebarCollapsed ? "text-center" : ""}`}>
              {isSidebarCollapsed ? "WS" : "Workspace"}
            </p>
            {!isSidebarCollapsed ? (
              <>
                <p className="mt-2 text-[15px] font-semibold">PardnaFi Admin</p>
                <p className="text-[13px] text-white/70 mt-1">Cycle window: Q2 2026</p>
              </>
            ) : null}
          </div>
        </aside>

        <main
          className={`w-full h-full transition-all duration-300 ${
            isSidebarCollapsed
              ? "lg:ml-[88px] lg:w-[calc(100%-88px)]"
              : "lg:ml-[18%] lg:w-[82%]"
          }`}
        >
          <div className="h-full overflow-y-auto overflow-x-hidden hide-scrollbar px-4 py-5 sm:px-6 lg:px-8 lg:py-6 [scrollbar-gutter:stable]">
            <div className="w-full space-y-6">
              <div className="sticky top-0 z-20 bg-[#f8fafc] pb-4">
                <header className="bg-white border border-[#e2e8f0] rounded-[24px] px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-[0_10px_24px_rgba(1,24,33,0.06)]">
                  <div>
                    <h1 className="text-[28px] font-bold text-[#011821] leading-tight">{title}</h1>
                    <p className="text-[14px] text-[#64748b]">{subtitle}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button type="button" className="hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-[13px] text-[#475569] cursor-pointer">
                      <CalendarDays className="w-4 h-4" />
                      Last 30 days
                    </button>
                    <div className="relative hidden sm:block">
                      <Search className="w-4 h-4 text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search..."
                        className="w-[220px] pl-9 pr-3 py-2.5 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] text-[14px] outline-none focus:ring-2 focus:ring-[#119c8f]/20 focus:border-[#119c8f]"
                      />
                    </div>
                    <div className="relative" ref={notificationRef}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsNotificationsOpen((prev) => !prev);
                          setIsProfileOpen(false);
                        }}
                        className="w-10 h-10 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] grid place-items-center cursor-pointer relative"
                        aria-label="Open notifications"
                      >
                        <Bell className="w-4 h-4 text-[#475569]" />
                        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#119c8f] text-white text-[10px] font-semibold grid place-items-center">
                          3
                        </span>
                      </button>

                      {isNotificationsOpen ? (
                        <div className="absolute right-0 mt-2 w-[320px] rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_14px_30px_rgba(1,24,33,0.14)] p-4 z-40">
                          <div className="flex items-center justify-between">
                            <p className="text-[15px] font-semibold text-[#011821]">Notifications</p>
                            <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-[#f0fdfa] text-[#0d877f]">Live Score: 92</span>
                          </div>
                          <div className="mt-3 space-y-2">
                            {notifications.map((item) => (
                              <Link
                                key={item.title}
                                to={item.to}
                                className="block rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-3 hover:border-[#119c8f4d] transition-colors"
                              >
                                <p className="text-[13px] font-medium text-[#011821]">{item.title}</p>
                                <p className="text-[12px] text-[#64748b] mt-1">{item.text}</p>
                              </Link>
                            ))}
                            <Link
                              to="/dashboard/notifications"
                              className="block text-center text-[12px] font-semibold text-[#119c8f] hover:text-[#0e857a] pt-1"
                            >
                              View all notifications
                            </Link>
                          </div>
                        </div>
                      ) : null}
                    </div>

                    <div className="relative" ref={profileRef}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsProfileOpen((prev) => !prev);
                          setIsNotificationsOpen(false);
                        }}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#f0fdfa] border border-[#e2e8f0] cursor-pointer"
                        aria-label="Open profile menu"
                      >
                        <UserCircle2 className="w-5 h-5 text-[#119c8f]" />
                        <span className="text-[14px] font-medium text-[#011821]">Ayo Kareem</span>
                        <ChevronDown className={`w-4 h-4 text-[#64748b] transition-transform ${isProfileOpen ? "rotate-180" : ""}`} />
                      </button>

                      {isProfileOpen ? (
                        <div className="absolute right-0 mt-2 w-[220px] rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_14px_30px_rgba(1,24,33,0.14)] p-2 z-40">
                          <Link to="/dashboard/profile" className="block w-full text-left rounded-xl px-3 py-2.5 text-[13px] text-[#011821] hover:bg-[#f8fafc] cursor-pointer">
                            My Profile
                          </Link>
                          <Link to="/dashboard/settings" className="w-full text-left rounded-xl px-3 py-2.5 text-[13px] text-[#011821] hover:bg-[#f8fafc] cursor-pointer inline-flex items-center gap-2">
                            <Settings className="w-4 h-4 text-[#64748b]" />
                            Account Settings
                          </Link>
                          <Link to="/login" className="w-full text-left rounded-xl px-3 py-2.5 text-[13px] text-[#b42318] hover:bg-[#fef3f2] cursor-pointer inline-flex items-center gap-2">
                            <LogOut className="w-4 h-4" />
                            Logout
                          </Link>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </header>
              </div>

              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
