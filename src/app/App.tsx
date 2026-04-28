import { RouterProvider } from "react-router";
import { router } from "./routes";

// Prevent MetaMask extension errors from crashing the preview sandbox
if (typeof window !== "undefined") {
  window.addEventListener("unhandledrejection", (event) => {
    const errorString = event.reason?.toString() || "";
    const stackString = event.reason?.stack?.toString() || "";
    if (
      errorString.includes("MetaMask") ||
      stackString.includes("nkbihfbeogaeaoehlefnkodbefgpgknn") ||
      errorString.includes("nkbihfbeogaeaoehlefnkodbefgpgknn")
    ) {
      event.preventDefault();
      console.warn("Suppressed MetaMask sandbox error:", event.reason);
    }
  });

  window.addEventListener("error", (event) => {
    const errorString = event.message || "";
    const stackString = event.error?.stack || "";
    if (
      errorString.includes("MetaMask") ||
      stackString.includes("nkbihfbeogaeaoehlefnkodbefgpgknn") ||
      event.filename?.includes("nkbihfbeogaeaoehlefnkodbefgpgknn")
    ) {
      event.preventDefault();
      console.warn("Suppressed MetaMask sandbox error:", event.error);
    }
  });
}

export default function App() {
  return <RouterProvider router={router} />;
}