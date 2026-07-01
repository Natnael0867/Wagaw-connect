import { ThemeProvider } from './lib/theme';
import { AuthProvider } from './lib/auth';
import { AdminProvider } from './lib/admin-auth';
import { useRoute } from './lib/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { BrowsePage } from './pages/BrowsePage';
import { FreelancerPage } from './pages/FreelancerPage';
import { ServicePage } from './pages/ServicePage';
import { JobsPage } from './pages/JobsPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { ContactPage } from './pages/ContactPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminOverviewPage } from './pages/admin/AdminOverviewPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminVerificationPage } from './pages/admin/AdminVerificationPage';
import { AdminJobsPage } from './pages/admin/AdminJobsPage';
import { AdminPaymentsPage } from './pages/admin/AdminPaymentsPage';
import { AdminWithdrawalsPage } from './pages/admin/AdminWithdrawalsPage';
import { AdminTicketsPage } from './pages/admin/AdminTicketsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { AdminAuditPage } from './pages/admin/AdminAuditPage';

function Router() {
  const route = useRoute();

  const isAuthPage = route.name === 'login' || route.name === 'signup';
  const isAdminPage = route.name === 'admin' || route.name === 'admin-login';
  const showChrome = !isAuthPage && !isAdminPage;

  return (
    <div className="flex min-h-screen flex-col">
      {showChrome && <Navbar />}
      <main className="flex-1">
        {route.name === 'home' && <HomePage />}
        {route.name === 'browse' && <BrowsePage />}
        {route.name === 'freelancer' && <FreelancerPage id={route.id} />}
        {route.name === 'service' && <ServicePage id={route.id} />}
        {route.name === 'jobs' && <JobsPage />}
        {route.name === 'login' && <AuthPage mode="login" />}
        {route.name === 'signup' && <AuthPage mode="signup" />}
        {route.name === 'dashboard' && <DashboardPage />}
        {route.name === 'blog' && <BlogPage />}
        {route.name === 'blog-post' && <BlogPostPage slug={route.slug} />}
        {route.name === 'how-it-works' && <HowItWorksPage />}
        {route.name === 'contact' && <ContactPage />}
        {route.name === 'admin-login' && <AdminLoginPage />}
        {route.name === 'admin' && route.section === 'overview' && <AdminOverviewPage />}
        {route.name === 'admin' && route.section === 'users' && <AdminUsersPage />}
        {route.name === 'admin' && route.section === 'verification' && <AdminVerificationPage />}
        {route.name === 'admin' && route.section === 'jobs' && <AdminJobsPage />}
        {route.name === 'admin' && route.section === 'payments' && <AdminPaymentsPage />}
        {route.name === 'admin' && route.section === 'withdrawals' && <AdminWithdrawalsPage />}
        {route.name === 'admin' && route.section === 'tickets' && <AdminTicketsPage />}
        {route.name === 'admin' && route.section === 'settings' && <AdminSettingsPage />}
        {route.name === 'admin' && route.section === 'audit' && <AdminAuditPage />}
      </main>
      {showChrome && <Footer />}
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AdminProvider>
          <Router />
        </AdminProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
