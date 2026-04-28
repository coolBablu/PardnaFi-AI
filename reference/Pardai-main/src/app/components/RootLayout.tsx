import { Outlet } from "react-router";
import { Toaster } from "sonner";

export function RootLayout() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Outlet />
      <Toaster position="top-center" richColors />
    </div>
  );
}