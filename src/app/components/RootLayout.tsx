import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Toaster } from "sonner";

function resolvePageTitle(pathname: string) {
  const pageTitles: Record<string, string> = {
    "/": "PardnaFi | Home",
    "/about": "PardnaFi | About Us",
    "/contact": "PardnaFi | Contact Us",
    "/help": "PardnaFi | Help & Support",
    "/who-is-pardnafi-for": "PardnaFi | Who Is PardnaFi For",
    "/learning-hub": "PardnaFi | Learning Hub",
    "/privacy": "PardnaFi | Privacy Policy",
    "/terms": "PardnaFi | Terms & Conditions",
    "/cookie-notice": "PardnaFi | Cookie Notice",
    "/copyright-policy": "PardnaFi | Copyright Policy",
    "/data-policy": "PardnaFi | Data Policy",
    "/login": "PardnaFi | Login",
    "/register": "PardnaFi | Register",
    "/forgot-password": "PardnaFi | Forgot Password",
    "/dashboard": "PardnaFi | Dashboard Overview",
    "/dashboard/savings-groups": "PardnaFi | Savings Groups",
    "/dashboard/transactions": "PardnaFi | Transactions",
    "/dashboard/governance": "PardnaFi | Governance",
    "/dashboard/reports": "PardnaFi | Reports",
    "/dashboard/settings": "PardnaFi | Settings",
    "/dashboard/profile": "PardnaFi | My Profile",
    "/dashboard/notifications": "PardnaFi | Notifications",
  };

  return pageTitles[pathname] ?? "PardnaFi";
}

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.title = resolvePageTitle(pathname);
  }, [pathname]);

  return null;
}

export function RootLayout() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <ScrollToTopOnRouteChange />
      <Outlet />
      <Toaster position="top-center" richColors />
    </div>
  );
}