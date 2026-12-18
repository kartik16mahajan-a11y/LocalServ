import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';
import {
  SERVICES_DATA,
  CITIES,
  CATEGORY_FILTERS,
  PLANS,
  COMBOS,
} from '../data/servicesData';
import { SEED_BOOKINGS, SEED_REVIEWS } from '../data/seedData';
import {
  fetchCatalog,
  fetchBookings,
  createBookingViaApi,
  updateBookingViaApi,
  fetchReviews,
  createReviewViaApi,
} from '../api/localservApi';

// Context API (global state): catalog, bookings, and reviews.
// Fetches from REST API (json-server) with automatic offline fallback to mock data + localStorage.
const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { currentUser, openAuth } = useAuth();
  const { showToast } = useToast();

  const [services, setServices] = useState(SERVICES_DATA);
  const [cities, setCities] = useState(CITIES);
  const [categoryFilters, setCategoryFilters] = useState(CATEGORY_FILTERS);
  const [plans, setPlans] = useState(PLANS);
  const [combos, setCombos] = useState(COMBOS);

  const [bookings, setBookings] = useLocalStorage('ls_bookings', SEED_BOOKINGS);
  const [reviews, setReviews] = useLocalStorage('ls_reviews', SEED_REVIEWS);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [apiStatus, setApiStatus] = useState('loading'); // 'loading' | 'api' | 'fallback'

  // The service the user is currently booking (null = booking popup closed)
  const [bookingTarget, setBookingTarget] = useState(null);

  const applyLoadedData = useCallback(
    (catalogRes, bookingsRes, reviewsRes) => {
      if (catalogRes.ok && catalogRes.data) {
        setServices(catalogRes.data.services);
        setCities(catalogRes.data.cities);
        setCategoryFilters(catalogRes.data.categoryFilters);
        setPlans(catalogRes.data.plans);
        setCombos(catalogRes.data.combos);
      }

      if (bookingsRes.ok && Array.isArray(bookingsRes.data)) {
        setBookings(bookingsRes.data);
      }

      if (reviewsRes.ok && Array.isArray(reviewsRes.data)) {
        setReviews(reviewsRes.data);
      }

      const isLiveApi =
        catalogRes.source === 'api' &&
        bookingsRes.source === 'api' &&
        reviewsRes.source === 'api';

      setApiStatus(isLiveApi ? 'api' : 'fallback');
    },
    [setBookings, setReviews]
  );

  const loadAllData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [catalogRes, bookingsRes, reviewsRes] = await Promise.all([
        fetchCatalog(),
        fetchBookings(),
        fetchReviews(),
      ]);
      applyLoadedData(catalogRes, bookingsRes, reviewsRes);
    } catch (err) {
      setError(err.message || 'Unable to load services right now.');
      setApiStatus('fallback');
    } finally {
      setLoading(false);
    }
  }, [applyLoadedData]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchCatalog(), fetchBookings(), fetchReviews()])
      .then(([catalogRes, bookingsRes, reviewsRes]) => {
        if (cancelled) return;
        applyLoadedData(catalogRes, bookingsRes, reviewsRes);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || 'Unable to load services right now.');
        setApiStatus('fallback');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [applyLoadedData]);

  // Called by every "Book" button on the site.
  const startBooking = useCallback(
    (service) => {
      if (!currentUser) {
        showToast('Please login as a user to book a service.', 'info');
        openAuth('login', 'user');
      } else if (currentUser.role === 'provider') {
        showToast('Providers cannot book services. Use a user account.', 'error');
      } else {
        setBookingTarget(service);
      }
    },
    [currentUser, openAuth, showToast]
  );

  const closeBooking = useCallback(() => setBookingTarget(null), []);

  const addBooking = useCallback(
    async (booking) => {
      setBookings((prev) => [booking, ...prev]);
      await createBookingViaApi(booking);
    },
    [setBookings]
  );

  const updateBooking = useCallback(
    async (id, changes) => {
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, ...changes } : b)));
      await updateBookingViaApi(id, changes);
    },
    [setBookings]
  );

  const addReview = useCallback(
    async (review) => {
      setReviews((prev) => [review, ...prev]);
      await createReviewViaApi(review);
    },
    [setReviews]
  );

  const value = {
    services,
    cities,
    categoryFilters,
    plans,
    combos,
    bookings,
    reviews,
    loading,
    error,
    apiStatus,
    refreshData: loadAllData,
    bookingTarget,
    startBooking,
    closeBooking,
    addBooking,
    updateBooking,
    addReview,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useData() {
  return useContext(DataContext);
}
