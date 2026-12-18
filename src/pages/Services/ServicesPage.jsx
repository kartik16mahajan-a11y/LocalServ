import { useState, useMemo, useEffect, useLayoutEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchTerm, setActiveGroup, setSortBy, resetFilters } from '../../store/servicesFilterSlice';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import useDebounce from '../../hooks/useDebounce';
import { formatPrice } from '../../utils/format';
import { filterServicesByQuery } from '../../utils/search';
import './ServicesPage.css';

function ServicesPage() {
  const { currentUser, favouriteIds, toggleFavourite, openAuth } = useAuth();
  const { services, categoryFilters, loading, error, refreshData, startBooking } = useData();
  const { showToast } = useToast();

  // The hero search box sends text in the URL: /services?search=plumber
  const [searchParams] = useSearchParams();

  // Redux Toolkit: search, category and sort live in the store (state.servicesFilter).
  const dispatch = useDispatch();
  const { searchTerm, activeGroup, sortBy } = useSelector((state) => state.servicesFilter);

  const urlSearch = searchParams.get('search') || '';

  // Local input value updates immediately for responsive typing;
  // debounced value updates Redux after 280ms to avoid filtering on every keystroke.
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch);
  const [searchInput, setSearchInput] = useState(urlSearch);
  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch);
    setSearchInput(urlSearch);
  }
  const debouncedSearch = useDebounce(searchInput, 280);

  // Local state: only whether the sort dropdown is open.
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [brokenImages, setBrokenImages] = useState({});
  const sortMenuRef = useRef(null);

  const sortOptions = [
    { value: 'popular', label: 'Most Popular', detail: 'Featured services first' },
    { value: 'price-asc', label: 'Price: Low to High', detail: 'Budget-friendly first' },
    { value: 'price-desc', label: 'Price: High to Low', detail: 'Premium services first' },
    { value: 'rating', label: 'Highest Rated', detail: 'Top customer ratings first' },
  ];

  // Reset filters on mount/unmount and sync URL ?search=...
  useLayoutEffect(() => {
    dispatch(resetFilters());
    if (urlSearch) dispatch(setSearchTerm(urlSearch));
    return () => {
      dispatch(resetFilters());
    };
  }, [dispatch, urlSearch]);

  // Sync debounced input into Redux store
  useEffect(() => {
    dispatch(setSearchTerm(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(event.target)) setSortMenuOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSortMenuOpen(false);
    };
    document.addEventListener('mousedown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  // Search + filter + sort. useMemo recalculates only when dependencies change.
  const displayedServices = useMemo(() => {
    const groupFiltered = activeGroup === 'all'
      ? services
      : services.filter((srv) => srv.filterGroup === activeGroup);

    const list = [...filterServicesByQuery(groupFiltered, searchTerm)];

    if (sortBy === 'price-asc') list.sort((a, b) => a.startingPrice - b.startingPrice);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.startingPrice - a.startingPrice);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else list.sort((a, b) => Number(b.popular) - Number(a.popular));

    return list;
  }, [services, activeGroup, searchTerm, sortBy]);

  const handleHeartClick = (serviceId) => {
    if (!currentUser) {
      showToast('Login to save services.', 'info');
      openAuth('login', 'user');
      return;
    }
    if (currentUser.role !== 'user') return;

    const wasSaved = favouriteIds.includes(serviceId);
    toggleFavourite(serviceId);
    showToast(wasSaved ? 'Removed from saved services.' : 'Saved to your account.', 'info');
  };

  const handleClearSearch = () => {
    setSearchInput('');
    dispatch(setSearchTerm(''));
  };

  const handleResetAll = () => {
    setSearchInput('');
    dispatch(resetFilters());
  };

  const showHearts = !currentUser || currentUser.role === 'user';
  const isDebouncing = searchInput.trim() !== searchTerm.trim();

  return (
    <div className="services-page-root">
      <div className="services-page-header">
        <div className="container">
          <span className="section-badge">Service Directory</span>
          <h1 className="section-title">All {services.length} Professional Services</h1>
          <p className="section-subtitle">
            Hire background-checked electricians, plumbers, chefs, tutors and technicians with upfront pricing.
          </p>
        </div>
      </div>

      <div className="container">
        <div className="services-controls-card">
          <div className="search-and-sort-row">
            <div className="services-search-input-wrap">
              <span aria-hidden="true">🔍</span>
              <input
                type="text"
                placeholder="Search services (e.g. electrician, cleaning, chef, tailor)..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                aria-label="Search services"
              />
              {isDebouncing && (
                <span className="search-debounce-hint" aria-live="polite">Searching...</span>
              )}
              {searchInput && (
                <button type="button" className="clear-search-btn" onClick={handleClearSearch} aria-label="Clear search">✕</button>
              )}
            </div>

            <div className="sort-select-wrap" ref={sortMenuRef}>
              <label id="sort-select-label">Sort By</label>
              <div className="sort-dropdown">
                <button
                  type="button"
                  className={`sort-dropdown-trigger ${sortMenuOpen ? 'is-open' : ''}`}
                  aria-labelledby="sort-select-label"
                  aria-haspopup="listbox"
                  aria-expanded={sortMenuOpen}
                  onClick={() => setSortMenuOpen((open) => !open)}
                >
                  <span className="sort-trigger-icon" aria-hidden="true">↕</span>
                  <span className="sort-trigger-value">{sortOptions.find((option) => option.value === sortBy)?.label}</span>
                  <svg className="sort-chevron" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                {sortMenuOpen && (
                  <div className="sort-dropdown-menu" role="listbox" aria-labelledby="sort-select-label">
                    <span className="sort-menu-eyebrow">SORT SERVICES</span>
                    {sortOptions.map((option) => (
                      <button
                        type="button"
                        role="option"
                        aria-selected={sortBy === option.value}
                        key={option.value}
                        className={`sort-dropdown-option ${sortBy === option.value ? 'selected' : ''}`}
                        onClick={() => { dispatch(setSortBy(option.value)); setSortMenuOpen(false); }}
                      >
                        <span className="sort-option-copy">
                          <span className="sort-option-label">{option.label}</span>
                          <span className="sort-option-detail">{option.detail}</span>
                        </span>
                        {sortBy === option.value && <span className="sort-option-check" aria-hidden="true">✓</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="service-filter-chips">
            {categoryFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-chip-btn ${activeGroup === f.id ? 'active' : ''}`}
                onClick={() => dispatch(setActiveGroup(f.id))}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="api-error-banner" role="alert">
            <span>{error}</span>
            <button type="button" className="btn btn-secondary" onClick={refreshData}>Retry</button>
          </div>
        )}

        <div className="results-count">
          Showing <strong>{displayedServices.length}</strong> of {services.length} verified services
        </div>

        {loading ? (
          <div className="services-grid-all" aria-label="Loading services">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="full-service-card service-card-skeleton" aria-hidden="true">
                <div className="skeleton-media" />
                <div className="service-card-body">
                  <div className="skeleton-line skeleton-sm" />
                  <div className="skeleton-line skeleton-title" />
                  <div className="skeleton-line skeleton-sub" />
                  <div className="skeleton-line skeleton-btn" />
                </div>
              </div>
            ))}
          </div>
        ) : displayedServices.length > 0 ? (
          <div className="services-grid-all">
            {displayedServices.map((srv) => {
              const isSaved = favouriteIds.includes(srv.id);
              const showFallbackIcon = !srv.image || brokenImages[srv.id];
              return (
                <article key={srv.id} className="full-service-card">
                  <div className="service-card-media">
                    {showFallbackIcon ? (
                      <div className="service-media-fallback" aria-hidden="true">
                        <span>{srv.icon}</span>
                      </div>
                    ) : (
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="service-card-img"
                        loading="lazy"
                        onError={() => setBrokenImages((prev) => ({ ...prev, [srv.id]: true }))}
                      />
                    )}
                    <span className="service-media-badge">
                      {srv.categoryLabel || 'Verified'}
                    </span>
                    <div className="service-media-top-right">
                      <span className="eta-badge">{srv.eta}</span>
                      {showHearts && (
                        <button
                          type="button"
                          className={`heart-btn ${isSaved ? 'saved' : ''}`}
                          onClick={() => handleHeartClick(srv.id)}
                          aria-label={isSaved ? `Remove ${srv.title} from saved services` : `Save ${srv.title}`}
                          aria-pressed={isSaved}
                        >
                          {isSaved ? '♥' : '♡'}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="service-card-body">
                    <div className="service-rating-line">
                      <span className="rating-star" aria-hidden="true">★</span>
                      <span className="rating-score">{srv.rating}</span>
                      <span className="rating-reviews-count">({srv.reviewsCount.toLocaleString('en-IN')} reviews)</span>
                    </div>

                    <h3 className="full-service-title">{srv.title}</h3>
                    <p className="full-service-tagline">{srv.tagline}</p>

                    <div className="service-badges-row">
                      {srv.badges.map((b) => (
                        <span key={b} className="badge-tag-sm">✓ {b}</span>
                      ))}
                    </div>

                    <div className="full-card-footer">
                      <div className="service-price-block">
                        <span className="price-caption">Starting At</span>
                        <span className="price-amount">
                          {formatPrice(srv.startingPrice)} <span className="price-unit-tag">/{srv.priceUnit}</span>
                        </span>
                      </div>
                      <button type="button" className="book-now-btn" onClick={() => startBooking(srv)}>
                        Book Now
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="no-results">
            <span className="no-results-icon">🔍</span>
            <h3>No services found</h3>
            <p>Try clearing your search term or selecting another category.</p>
            <button type="button" className="btn btn-primary" onClick={handleResetAll}>Reset Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ServicesPage;
