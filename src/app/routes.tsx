import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { ForgotPassword } from "./pages/ForgotPassword";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsAndConditions } from "./pages/TermsAndConditions";
import { HelpSupport } from "./pages/HelpSupport";
import { ContactUs } from "./pages/ContactUs";
import { WhoIsPardnaFiFor } from "./pages/WhoIsPardnaFiFor";
import { LearningHub } from "./pages/LearningHub";
import { AboutUs } from "./pages/AboutUs";
import { CookieNotice } from "./pages/CookieNotice";
import { CopyrightPolicy } from "./pages/CopyrightPolicy";
import { DataPolicy } from "./pages/DataPolicy";
import { Dashboard } from "./pages/Dashboard";
import { DashboardSavingsGroups } from "./pages/DashboardSavingsGroups";
import { DashboardTransactions } from "./pages/DashboardTransactions";
import { DashboardGovernance } from "./pages/DashboardGovernance";
import { DashboardReports } from "./pages/DashboardReports";
import { DashboardSettings } from "./pages/DashboardSettings";
import { DashboardProfile } from "./pages/DashboardProfile";
import { DashboardNotifications } from "./pages/DashboardNotifications";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "login", Component: Login },
      { path: "register", Component: Register },
      { path: "forgot-password", Component: ForgotPassword },
      { path: "privacy", Component: PrivacyPolicy },
      { path: "terms", Component: TermsAndConditions },
      { path: "help", Component: HelpSupport },
      { path: "contact", Component: ContactUs },
      { path: "who-is-pardnafi-for", Component: WhoIsPardnaFiFor },
      { path: "learning-hub", Component: LearningHub },
      { path: "about", Component: AboutUs },
      { path: "dashboard", Component: Dashboard },
      { path: "dashboard/savings-groups", Component: DashboardSavingsGroups },
      { path: "dashboard/transactions", Component: DashboardTransactions },
      { path: "dashboard/governance", Component: DashboardGovernance },
      { path: "dashboard/reports", Component: DashboardReports },
      { path: "dashboard/settings", Component: DashboardSettings },
      { path: "dashboard/profile", Component: DashboardProfile },
      { path: "dashboard/notifications", Component: DashboardNotifications },
      { path: "cookie-notice", Component: CookieNotice },
      { path: "copyright-policy", Component: CopyrightPolicy },
      { path: "data-policy", Component: DataPolicy }
    ]
  }
]);