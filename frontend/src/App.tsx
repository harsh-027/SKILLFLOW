import { lazy, ReactNode, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToastContainer from "@/components/ToastContainer";
import LoadingIndicator from "@/components/LoadingIndicator";
import SeoManager from "@/components/SeoManager";

import { useApp } from "@/context/AppContext";
import { isDashboardShellPath } from "@/lib/navigation";

const LandingPage = lazy(() => import("@/pages/LandingPage"));
const RegisterPage = lazy(() => import("@/pages/RegisterPage"));
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const ForgotPasswordPage = lazy(() => import("@/pages/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("@/pages/ResetPasswordPage"));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicyPage"));
const TermsPage = lazy(() => import("@/pages/TermsPage"));
const CommunityPage = lazy(() => import("@/pages/CommunityPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const StudyPlannerPage = lazy(() => import("@/pages/StudyPlannerPage"));
const UsersPage = lazy(() => import("@/pages/UsersPage"));
const RequestsPage = lazy(() => import("@/pages/RequestsPage"));
const CreatePostPage = lazy(() => import("@/pages/CreatePostPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const Messages = lazy(() => import("@/pages/Messages"));
const AdminLayout = lazy(() => import("@/components/admin/AdminLayout"));
const AdminDashboardPage = lazy(() => import("@/pages/admin/AdminDashboardPage"));
const AdminUsersPage = lazy(() => import("@/pages/admin/AdminUsersPage"));
const AdminReportsPage = lazy(() => import("@/pages/admin/AdminReportsPage"));
const AdminSkillsPage = lazy(() => import("@/pages/admin/AdminSkillsPage"));
const AdminAnalyticsPage = lazy(() => import("@/pages/admin/AdminAnalyticsPage"));
const AdminSettingsPage = lazy(() => import("@/pages/admin/AdminSettingsPage"));

function RouteFallback() {
  return <div className="loading-screen"><LoadingIndicator /></div>;
}

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { currentUser, bootstrapping } = useApp();
  const location = useLocation();

  if (bootstrapping) {
    return <div className="loading-screen"><LoadingIndicator /></div>;
  }

  if (!currentUser) {
    return <Navigate to="/" state={{ authModal: "login", returnTo: location.pathname }} replace />;
  }

  return <>{children}</>;
}

function AdminRoute({ children }: { children: ReactNode }) {
  const { currentUser, bootstrapping } = useApp();
  const location = useLocation();

  if (bootstrapping) {
    return <div className="loading-screen"><LoadingIndicator /></div>;
  }

  if (!currentUser) {
    return <Navigate to="/" state={{ authModal: "login", returnTo: location.pathname }} replace />;
  }

  if (currentUser.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <>
      <SeoManager />
      <div key={location.pathname} className="route-enter">
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="/register" element={<Navigate to="/" state={{ authModal: "register" }} replace />} />
          <Route path="/login" element={<Navigate to="/" state={{ authModal: "login" }} replace />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route
            path="/ai"
            element={
              <ProtectedRoute>
                <StudyPlannerPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/study-planner"
            element={
              <ProtectedRoute>
                <StudyPlannerPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/community"
            element={<Navigate to="/feed" replace />}
          />
          <Route
            path="/feed"
            element={
              <ProtectedRoute>
                <CommunityPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <UsersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile/:id"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Navigate to="/home" replace />
              </ProtectedRoute>
            }
          />
          <Route
            path="/requests"
            element={
              <ProtectedRoute>
                <RequestsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create-post"
            element={
              <ProtectedRoute>
                <CreatePostPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/messages/:userId"
            element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminLayout />
              </AdminRoute>
            }
          >
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="skills" element={<AdminSkillsPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="analytics" element={<AdminAnalyticsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>
    </>
  );
}

function App() {
  const { currentUser } = useApp();
  const location = useLocation();

  const isLandingRoute = location.pathname === "/";
  const isLegalRoute = location.pathname === "/privacy" || location.pathname === "/terms";
  const isAuthRoute =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot-password" ||
    location.pathname.startsWith("/reset-password/") ||
    isLegalRoute;
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isDashboardShell = Boolean(currentUser) && isDashboardShellPath(location.pathname);

  if (isAdminRoute) {
    return (
      <div className="resend-shell min-h-screen">
        <AnimatedRoutes />
        <ToastContainer />
      </div>
    );
  }

  if (isDashboardShell) {
    return (
      <div className="resend-shell relative min-h-screen overflow-x-hidden">
        <div className="relative z-10 app-layout">
          <Navbar />
          <div className="app-body">
            <main className="app-main">
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
          <ToastContainer />
        </div>
      </div>
    );
  }

  return (
    <div className="resend-shell relative min-h-screen overflow-x-hidden">
      <div className="relative z-10 app-surface-layer">
        {!isLandingRoute && !isAuthRoute ? <Navbar /> : null}
        <main
          className={
            isLandingRoute || isAuthRoute
              ? "relative z-10 w-full p-0"
              : "mx-auto w-full max-w-7xl px-4 pb-8 pt-24 sm:px-6"
          }
        >
          <AnimatedRoutes />
        </main>
        {!isLandingRoute ? <Footer /> : null}
        <ToastContainer />
      </div>
    </div>
  );
}

export default App;
