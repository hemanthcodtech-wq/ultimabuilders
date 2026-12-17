import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import SplashScreen from './components/SplashScreen';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const WhyChooseUsPage = lazy(() => import('./pages/WhyChooseUsPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PackagesPage = lazy(() => import('./pages/PackagesPage'));
const ElevationsPage = lazy(() => import('./pages/ElevationsPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const FranchisePage = lazy(() => import('./pages/FranchisePage'));
const FranchiseApplyPage = lazy(() => import('./pages/FranchiseApplyPage'));
const BuilderPartnershipPage = lazy(() => import('./pages/BuilderPartnershipPage'));
const BuilderRegisterPage = lazy(() => import('./pages/BuilderRegisterPage'));
const GetQuotePage = lazy(() => import('./pages/GetQuotePage'));
const CostCalculatorPage = lazy(() => import('./pages/CostCalculatorPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FaqsPage = lazy(() => import('./pages/FaqsPage'));
const PolicyPage = lazy(() => import('./pages/PolicyPage'));
const ClaimsRequestPage = lazy(() => import('./pages/ClaimsRequestPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const PortalLoginPage = lazy(() => import('./pages/portal/PortalLoginPage'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminModulePage = lazy(() => import('./pages/admin/AdminModulePage'));
const FranchiseLayout = lazy(() => import('./pages/franchise/FranchiseLayout'));
const FranchiseDashboard = lazy(() => import('./pages/franchise/FranchiseDashboard'));
const FranchiseModulePage = lazy(() => import('./pages/franchise/FranchiseModulePage'));
const FranchiseAddCustomerPage = lazy(() => import('./pages/franchise/FranchiseAddCustomerPage'));
const FranchiseProfile = lazy(() => import('./pages/franchise/FranchiseProfile'));
const FranchiseSupport = lazy(() => import('./pages/franchise/FranchiseSupport'));
const BuilderLayout = lazy(() => import('./pages/builder/BuilderLayout'));
const BuilderDashboard = lazy(() => import('./pages/builder/BuilderDashboard'));
const BuilderAvailableProjects = lazy(() => import('./pages/builder/BuilderAvailableProjects'));
const BuilderSubmitQuotation = lazy(() => import('./pages/builder/BuilderSubmitQuotation'));
const BuilderQuotations = lazy(() => import('./pages/builder/BuilderQuotations'));
const BuilderAssignedProjects = lazy(() => import('./pages/builder/BuilderAssignedProjects'));
const BuilderNotifications = lazy(() => import('./pages/builder/BuilderNotifications'));
const BuilderProfile = lazy(() => import('./pages/builder/BuilderProfile'));
const BuilderMaterials = lazy(() => import('./pages/builder/BuilderMaterials'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#FAF8F2]">
      <div className="w-8 h-8 border-2 border-[#C5A46D] border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <SplashScreen />
        <Layout>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServicesPage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/elevations" element={<ElevationsPage />} />
              <Route path="/elevations/:slug" element={<ElevationsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectsPage />} />
              <Route path="/franchise" element={<FranchisePage />} />
              <Route path="/franchise/apply" element={<FranchiseApplyPage />} />
              <Route path="/builder-partnership" element={<BuilderPartnershipPage />} />
              <Route path="/builder/register" element={<BuilderRegisterPage />} />
              <Route path="/gallery" element={<ElevationsPage />} />
              <Route path="/get-quote" element={<GetQuotePage />} />
              <Route path="/cost-calculator" element={<CostCalculatorPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faqs" element={<FaqsPage />} />
              <Route path="/privacy-policy" element={<PolicyPage type="privacy" />} />
              <Route path="/terms-and-conditions" element={<PolicyPage type="terms" />} />
              <Route path="/franchise-policy" element={<PolicyPage type="franchise" />} />
              <Route path="/builder-policy" element={<PolicyPage type="builder" />} />
              <Route path="/warranty-policy" element={<PolicyPage type="warranty" />} />
              <Route path="/delay-compensation-policy" element={<PolicyPage type="delay" />} />
              <Route path="/refund-policy" element={<PolicyPage type="refund" />} />
              <Route path="/claims-request" element={<ClaimsRequestPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />

              {/* Dedicated Admin & Franchise Login */}
              <Route path="/admin/login" element={<PortalLoginPage role="admin" />} />
              <Route path="/franchise/login" element={<PortalLoginPage role="franchise" />} />
              <Route path="/builder/login" element={<PortalLoginPage role="builder" />} />

              {/* Admin Panel Nested Routes */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="customers" element={<AdminModulePage moduleKey="leads" />} />
                <Route path="leads" element={<AdminModulePage moduleKey="leads" />} />
                <Route path="franchises" element={<AdminModulePage moduleKey="franchises" />} />
                <Route path="franchises/applications" element={<AdminModulePage moduleKey="franchises" />} />
                <Route path="territories" element={<AdminModulePage moduleKey="territories" />} />
                <Route path="builders" element={<AdminModulePage moduleKey="builders" />} />
                <Route path="builders/applications" element={<AdminModulePage moduleKey="builders" />} />
                <Route path="projects" element={<AdminModulePage moduleKey="projects" />} />
                <Route path="elevations" element={<AdminModulePage moduleKey="elevations" />} />
                <Route path="quotations" element={<AdminModulePage moduleKey="quotations" />} />
                <Route path="inspections" element={<AdminModulePage moduleKey="inspections" />} />
                <Route path="commissions" element={<AdminModulePage moduleKey="commissions" />} />
                <Route path="payments" element={<AdminModulePage moduleKey="payments" />} />
                <Route path="deposits" element={<AdminModulePage moduleKey="payments" />} />
                <Route path="refunds" element={<AdminModulePage moduleKey="payments" />} />
                <Route path="claims" element={<AdminModulePage moduleKey="claims" />} />
                <Route path="reports" element={<AdminModulePage moduleKey="reports" />} />
                <Route path="website" element={<AdminModulePage moduleKey="website" />} />
                <Route path="materials" element={<AdminModulePage moduleKey="materials" />} />
                <Route path="notifications" element={<AdminModulePage moduleKey="notifications" />} />
                <Route path="settings" element={<AdminModulePage moduleKey="settings" />} />
              </Route>

              {/* Franchise Panel Nested Routes */}
              <Route path="/franchise" element={<FranchiseLayout />}>
                <Route path="dashboard" element={<FranchiseDashboard />} />
                <Route path="territory" element={<FranchiseModulePage moduleKey="territory" />} />
                <Route path="leads" element={<FranchiseModulePage moduleKey="leads" />} />
                <Route path="customers/add" element={<FranchiseAddCustomerPage />} />
                <Route path="projects" element={<FranchiseModulePage moduleKey="projects" />} />
                <Route path="builders" element={<FranchiseModulePage moduleKey="builders" />} />
                <Route path="quotations" element={<FranchiseModulePage moduleKey="quotations" />} />
                <Route path="commissions" element={<FranchiseModulePage moduleKey="commissions" />} />
                <Route path="payments" element={<FranchiseModulePage moduleKey="payments" />} />
                <Route path="reports" element={<FranchiseModulePage moduleKey="reports" />} />
                <Route path="marketing" element={<FranchiseModulePage moduleKey="materials" />} />
                <Route path="materials" element={<FranchiseModulePage moduleKey="materials" />} />
                <Route path="notifications" element={<FranchiseModulePage moduleKey="notifications" />} />
                <Route path="profile" element={<FranchiseProfile />} />
                <Route path="support" element={<FranchiseSupport />} />
              </Route>

              {/* Builder Panel Nested Routes */}
              <Route path="/builder" element={<BuilderLayout />}>
                <Route path="dashboard" element={<BuilderDashboard />} />
                <Route path="available-projects" element={<BuilderAvailableProjects />} />
                <Route path="available-projects/:id" element={<BuilderAvailableProjects />} />
                <Route path="assigned-projects" element={<BuilderAssignedProjects />} />
                <Route path="assigned-projects/:id" element={<BuilderAssignedProjects />} />
                <Route path="quotations" element={<BuilderQuotations />} />
                <Route path="quotations/:id" element={<BuilderQuotations />} />
                <Route path="quotations/submit/:projectId" element={<BuilderSubmitQuotation />} />
                <Route path="materials" element={<BuilderMaterials />} />
                <Route path="notifications" element={<BuilderNotifications />} />
                <Route path="profile" element={<BuilderProfile />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
