import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './layouts/Navbar/Navbar';
import Footer from './layouts/Footer/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import AuthModal from './components/AuthModal';
import BookingModal from './components/BookingModal';

import HomePage from './pages/Home/HomePage';

// Route-based code splitting (lazy loading) for production optimization
const ServicesPage = lazy(() => import('./pages/Services/ServicesPage'));
const BookingsPage = lazy(() => import('./pages/Bookings/BookingsPage'));
const PlansPage = lazy(() => import('./pages/Plans/PlansPage'));
const ReviewsPage = lazy(() => import('./pages/Reviews/ReviewsPage'));
const ConsumerProfile = lazy(() => import('./pages/ConsumerProfile/ConsumerProfile'));
const ProviderDashboard = lazy(() => import('./pages/ProviderDashboard/ProviderDashboard'));
const NotFound = lazy(() => import('./pages/NotFound/NotFound'));

import { useAuth } from './context/AuthContext';
import { useData } from './context/DataContext';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function PageLoader() {
  return (
    <div className="page-loading-fallback" role="status" aria-live="polite">
      <div className="page-loading-spinner" />
      <span>Loading LocalServ...</span>
    </div>
  );
}

function App() {
  const { authModal } = useAuth();
  const { bookingTarget, closeBooking } = useData();

  return (
    <div className="app-layout">
      <ScrollToTop />
      <Navbar />

      <main className="main-content-body">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {/* Public pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/plans" element={<PlansPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />

            {/* User-only pages */}
            <Route path="/bookings" element={<ProtectedRoute role="user"><BookingsPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute role="user"><ConsumerProfile /></ProtectedRoute>} />

            {/* Provider-only page */}
            <Route path="/provider" element={<ProtectedRoute role="provider"><ProviderDashboard /></ProtectedRoute>} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />

      {/* Popups are shown only when needed */}
      {authModal.open && <AuthModal />}
      {bookingTarget && <BookingModal service={bookingTarget} onClose={closeBooking} />}
    </div>
  );
}

export default App;
