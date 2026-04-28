import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Toaster } from "sonner";

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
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