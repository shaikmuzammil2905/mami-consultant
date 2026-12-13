import { lazy, Suspense, useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { ModalProvider, useModal } from './context/ModalContext';
import { ContentProvider } from './context/ContentContext';
import { AdminAuthProvider } from './admin/AdminAuthContext';
import AdminProtectedRoute from './admin/AdminProtectedRoute';
import AdminLayout from './admin/AdminLayout';
import AdminLogin from './admin/AdminLogin';

import ScrollProgress from './components/ScrollProgress';
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import PopupModal from './components/PopupModal';
import CurrentOpeningsPopup from './components/CurrentOpeningsPopup';
import PageLoadingFallback from './components/PageLoadingFallback';
import ErrorBoundary from './components/ErrorBoundary';
import SplashScreen from './components/SplashScreen';

// Public Website Pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const WhyChooseUs = lazy(() => import('./pages/WhyChooseUs'));
const Services = lazy(() => import('./pages/Services'));
const Licensing = lazy(() => import('./pages/Licensing'));
const InternationalRegistration = lazy(() => import('./pages/InternationalRegistration'));
const Documentation = lazy(() => import('./pages/Documentation'));
const CareerCounselling = lazy(() => import('./pages/CareerCounselling'));
const ServiceDetails = lazy(() => import('./pages/ServiceDetails'));
const Training = lazy(() => import('./pages/Training'));
const TrainingCourseDetails = lazy(() => import('./pages/TrainingCourseDetails'));
const Jobs = lazy(() => import('./pages/Jobs'));
const JobDetails = lazy(() => import('./pages/JobDetails'));
const Career = lazy(() => import('./pages/Career'));
const CareerApply = lazy(() => import('./pages/CareerApply'));
const Collaborate = lazy(() => import('./pages/Collaborate'));
const CollaborateRequirement = lazy(() => import('./pages/CollaborateRequirement'));
const Contact = lazy(() => import('./pages/Contact'));
const Enquiry = lazy(() => import('./pages/Enquiry'));
const Registration = lazy(() => import('./pages/Registration'));
const PayPage = lazy(() => import('./pages/PayPage'));
const BusinessSetup = lazy(() => import('./pages/BusinessSetup'));
const HireThroughMami = lazy(() => import('./pages/HireThroughMami'));
const HospitalClinicSetup = lazy(() => import('./pages/HospitalClinicSetup'));
const DoctorsProfessionals = lazy(() => import('./pages/DoctorsProfessionals'));
const HealthcareInvestment = lazy(() => import('./pages/HealthcareInvestment'));
const BusinessCollaboration = lazy(() => import('./pages/BusinessCollaboration'));
const HospitalSetup = lazy(() => import('./pages/HospitalSetup'));
const ClinicSetup = lazy(() => import('./pages/ClinicSetup'));
const BusinessGrowth = lazy(() => import('./pages/BusinessGrowth'));
const Gallery = lazy(() => import('./pages/Gallery'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Admin CMS Manager Pages
const AdminDashboard = lazy(() => import('./admin/pages/AdminDashboard'));
const InquiriesManager = lazy(() => import('./admin/pages/InquiriesManager'));
const ApplicationsManager = lazy(() => import('./admin/pages/ApplicationsManager'));
const CollaborationManager = lazy(() => import('./admin/pages/CollaborationManager'));
const ServicesManager = lazy(() => import('./admin/pages/ServicesManager'));
const HeroManager = lazy(() => import('./admin/pages/HeroManager'));
const AboutManager = lazy(() => import('./admin/pages/AboutManager'));
const JobsManager = lazy(() => import('./admin/pages/JobsManager'));
const TestimonialsManager = lazy(() => import('./admin/pages/TestimonialsManager'));
const HeaderNavManager = lazy(() => import('./admin/pages/HeaderNavManager'));
const GalleryManager = lazy(() => import('./admin/pages/GalleryManager'));
const JobSeekersDiary = lazy(() => import('./admin/pages/JobSeekersDiary'));
const HospitalsDiary = lazy(() => import('./admin/pages/HospitalsDiary'));
const ClientMeetingGallery = lazy(() => import('./admin/pages/ClientMeetingGallery'));
const MediaLibrary = lazy(() => import('./admin/pages/MediaLibrary'));
const SettingsManager = lazy(() => import('./admin/pages/SettingsManager'));
const SeoManager = lazy(() => import('./admin/pages/SeoManager'));

function ScrollToTopOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function PageTransitionWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

function AppShell() {
  const location = useLocation();
  const { modalState, closeModal } = useModal();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.location.pathname.startsWith('/admin')) return false;
    try {
      const seen = sessionStorage.getItem('mami_splash_seen');
      if (seen) return false;
      sessionStorage.setItem('mami_splash_seen', '1');
      return true;
    } catch {
      return false;
    }
  });

  const [showOpeningsPopup, setShowOpeningsPopup] = useState(false);

  useEffect(() => {
    if (isAdminRoute || showSplash) return undefined;
    const timer = setTimeout(() => {
      setShowOpeningsPopup(true);
    }, 350);
    return () => clearTimeout(timer);
  }, [isAdminRoute, showSplash]);

  // Admin Route Layout (Separate dedicated admin console without public header/footer)
  if (isAdminRoute) {
    return (
      <ErrorBoundary>
        <Suspense fallback={<PageLoadingFallback />}>
          <Routes>
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <AdminProtectedRoute>
                  <AdminLayout />
                </AdminProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="inquiries" element={<InquiriesManager />} />
              <Route path="applications" element={<ApplicationsManager />} />
              <Route path="collaborations" element={<CollaborationManager />} />
              <Route path="services" element={<ServicesManager />} />
              <Route path="hero" element={<HeroManager />} />
              <Route path="about" element={<AboutManager />} />
              <Route path="jobs" element={<JobsManager />} />
              <Route path="testimonials" element={<TestimonialsManager />} />
              <Route path="gallery" element={<GalleryManager />} />
              <Route path="job-seekers" element={<JobSeekersDiary />} />
              <Route path="hospitals" element={<HospitalsDiary />} />
              <Route path="meeting-gallery" element={<ClientMeetingGallery />} />
              <Route path="header" element={<HeaderNavManager />} />
              <Route path="media" element={<MediaLibrary />} />
              <Route path="settings" element={<SettingsManager />} />
              <Route path="seo" element={<SeoManager />} />
            </Route>
            <Route path="*" element={<AdminLogin />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    );
  }

  // Public Website Shell
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#173B63]">
      <SplashScreen isVisible={showSplash} onFinish={() => setShowSplash(false)} />
      <ScrollProgress />
      <TopBar />
      <Header />
      <ScrollToTopOnNavigate />

      <main className="flex-1">
        <ErrorBoundary>
          <Suspense fallback={<PageLoadingFallback />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageTransitionWrapper><Home /></PageTransitionWrapper>} />
                <Route path="/about" element={<PageTransitionWrapper><About /></PageTransitionWrapper>} />
                <Route path="/gallery" element={<PageTransitionWrapper><Gallery /></PageTransitionWrapper>} />
                <Route path="/why-choose-us" element={<PageTransitionWrapper><WhyChooseUs /></PageTransitionWrapper>} />
                <Route path="/services" element={<PageTransitionWrapper><Services /></PageTransitionWrapper>} />
                <Route path="/services/healthcare-licensing" element={<PageTransitionWrapper><Licensing /></PageTransitionWrapper>} />
                <Route path="/services/international-registration" element={<PageTransitionWrapper><InternationalRegistration /></PageTransitionWrapper>} />
                <Route path="/services/documentation" element={<PageTransitionWrapper><Documentation /></PageTransitionWrapper>} />
                <Route path="/services/career-counselling" element={<PageTransitionWrapper><CareerCounselling /></PageTransitionWrapper>} />
                <Route path="/services/training" element={<PageTransitionWrapper><ServiceDetails serviceIdProp="training" /></PageTransitionWrapper>} />
                <Route path="/services/mock-tests" element={<PageTransitionWrapper><ServiceDetails serviceIdProp="mock-tests" /></PageTransitionWrapper>} />
                <Route path="/services/recruitment" element={<PageTransitionWrapper><ServiceDetails serviceIdProp="recruitment" /></PageTransitionWrapper>} />
                <Route path="/services/:slug" element={<PageTransitionWrapper><ServiceDetails /></PageTransitionWrapper>} />
                <Route path="/training" element={<PageTransitionWrapper><Training /></PageTransitionWrapper>} />
                <Route path="/training/:courseId" element={<PageTransitionWrapper><TrainingCourseDetails /></PageTransitionWrapper>} />
                <Route path="/jobs" element={<PageTransitionWrapper><Jobs /></PageTransitionWrapper>} />
                <Route path="/jobs/:id" element={<PageTransitionWrapper><JobDetails /></PageTransitionWrapper>} />
                <Route path="/career" element={<PageTransitionWrapper><Career /></PageTransitionWrapper>} />
                <Route path="/career/apply" element={<PageTransitionWrapper><CareerApply /></PageTransitionWrapper>} />
                <Route path="/collaborate" element={<PageTransitionWrapper><Collaborate /></PageTransitionWrapper>} />
                <Route path="/collaborate/requirement" element={<PageTransitionWrapper><CollaborateRequirement /></PageTransitionWrapper>} />
                <Route path="/contact" element={<PageTransitionWrapper><Contact /></PageTransitionWrapper>} />
                <Route path="/enquiry" element={<PageTransitionWrapper><Enquiry /></PageTransitionWrapper>} />
                <Route path="/registration" element={<PageTransitionWrapper><Registration /></PageTransitionWrapper>} />
                <Route path="/registration-form" element={<PageTransitionWrapper><Registration /></PageTransitionWrapper>} />
                <Route path="/register" element={<PageTransitionWrapper><Registration /></PageTransitionWrapper>} />
                <Route path="/to-pay" element={<PageTransitionWrapper><PayPage /></PageTransitionWrapper>} />
                <Route path="/business-setup" element={<PageTransitionWrapper><BusinessSetup /></PageTransitionWrapper>} />
                <Route path="/uae-expansion" element={<PageTransitionWrapper><BusinessSetup /></PageTransitionWrapper>} />
                <Route path="/hire-through-mami" element={<PageTransitionWrapper><HireThroughMami /></PageTransitionWrapper>} />
                <Route path="/hospital-clinic-setup" element={<PageTransitionWrapper><HospitalClinicSetup /></PageTransitionWrapper>} />
                <Route path="/doctors-professionals" element={<PageTransitionWrapper><DoctorsProfessionals /></PageTransitionWrapper>} />
                <Route path="/healthcare-investment" element={<PageTransitionWrapper><HealthcareInvestment /></PageTransitionWrapper>} />
                <Route path="/business-collaboration" element={<PageTransitionWrapper><BusinessCollaboration /></PageTransitionWrapper>} />
                <Route path="/hospital-setup" element={<PageTransitionWrapper><HospitalSetup /></PageTransitionWrapper>} />
                <Route path="/clinic-setup" element={<PageTransitionWrapper><ClinicSetup /></PageTransitionWrapper>} />
                <Route path="/business-growth" element={<PageTransitionWrapper><BusinessGrowth /></PageTransitionWrapper>} />
                <Route path="*" element={<PageTransitionWrapper><NotFound /></PageTransitionWrapper>} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
      <FloatingActions />

      <PopupModal
        isOpen={modalState.isOpen}
        type={modalState.type}
        payload={modalState.payload}
        onClose={closeModal}
      />

      <CurrentOpeningsPopup
        isOpen={showOpeningsPopup}
        onClose={() => setShowOpeningsPopup(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <ContentProvider>
          <AdminAuthProvider>
            <ModalProvider>
              <AppShell />
            </ModalProvider>
          </AdminAuthProvider>
        </ContentProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}
