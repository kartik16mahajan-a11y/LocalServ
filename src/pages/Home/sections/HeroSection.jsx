import { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useDebounce from '../../../hooks/useDebounce';
import { filterServicesByQuery } from '../../../utils/search';
import { useData } from '../../../context/DataContext';

const POPULAR_SEARCHES = [
  { label: 'Electrician', query: 'Electrician', icon: '⚡' },
  { label: 'Plumber', query: 'Plumber', icon: '🔧' },
  { label: 'House Cleaning', query: 'House Cleaning', icon: '🧹' },
  { label: 'AC Repair', query: 'AC', icon: '❄️' },
  { label: 'Home Chef', query: 'Home Chef', icon: '👨‍🍳' },
];

function HeroSection() {
  const { reviews, services, cities } = useData();
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  const debouncedQuery = useDebounce(query, 200);
  const suggestions = useMemo(() => {
    if (!debouncedQuery.trim() || query !== debouncedQuery) return [];
    return filterServicesByQuery(services, debouncedQuery).slice(0, 5);
  }, [services, query, debouncedQuery]);

  const averageRating = useMemo(() => {
    if (!reviews || reviews.length === 0) return '4.9';
    const total = reviews.reduce((sum, item) => sum + Number(item.rating || 0), 0);
    return (total / reviews.length).toFixed(1);
  }, [reviews]);

  const buildServicesUrl = (searchText = '') => {
    const params = new URLSearchParams();
    if (searchText) params.set('search', searchText);
    if (selectedCity) params.set('city', selectedCity);
    const qs = params.toString();
    return qs ? `/services?${qs}` : '/services';
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (highlightedIndex >= 0 && suggestions[highlightedIndex]) {
      handleSuggestionClick(suggestions[highlightedIndex].title);
      return;
    }
    navigate(buildServicesUrl(query.trim()));
    setShowSuggestions(false);
    setHighlightedIndex(-1);
  };

  const handleSuggestionClick = (title) => {
    setQuery(title);
    setShowSuggestions(false);
    setHighlightedIndex(-1);
    navigate(buildServicesUrl(title));
  };

  const handleQuickSearch = (term) => {
    navigate(buildServicesUrl(term));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setShowSuggestions(false);
      setHighlightedIndex(-1);
      return;
    }
    if (!showSuggestions || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev <= 0 ? suggestions.length - 1 : prev - 1));
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (inputRef.current && !inputRef.current.contains(e.target)) {
        setShowSuggestions(false);
        setHighlightedIndex(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <section className="hero-section">
      {/* Animated background orbs */}
      <div className="hero-bg-orb hero-orb-1" />
      <div className="hero-bg-orb hero-orb-2" />
      <div className="hero-bg-orb hero-orb-3" />

      <div className="container">
        <div className="hero-inner">
          {/* Trust badge */}
          <div className="hero-trust-badge">
            <span className="trust-badge-dot" />
            <span>Verified local service professionals</span>
            <span className="trust-badge-sep">·</span>
            <span className="trust-badge-highlight">{averageRating}★ avg rating</span>
          </div>

          {/* Heading */}
          <h1 className="hero-title">
            Trusted Help for Your Home,{' '}
            <span className="hero-title-highlight">
              Just a Booking Away
            </span>
          </h1>

          <p className="hero-description">
            Book background-checked electricians, plumbers, cleaners, chefs and
            tutors with fixed pricing and on-time arrival — across {cities.length} cities.
          </p>

          {/* Search card */}
          <div className="hero-search-card">
            <form className="hero-search-form" onSubmit={handleSearch}>
              {/* City picker */}
              <div className="hero-city-select-wrap">
                <span className="hero-input-icon" aria-hidden="true">📍</span>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="hero-city-select"
                  aria-label="Select city"
                >
                  <option value="">All Cities</option>
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="hero-search-divider" />

              {/* Autocomplete search */}
              <div className="hero-query-wrap" ref={inputRef}>
                <span className="hero-input-icon" aria-hidden="true">🔍</span>
                <input
                  type="text"
                  placeholder="What do you need? e.g. plumber, cleaning..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowSuggestions(true);
                    setHighlightedIndex(-1);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onKeyDown={handleKeyDown}
                  className="hero-query-input"
                  aria-label="Search services"
                  aria-expanded={showSuggestions && suggestions.length > 0}
                  aria-controls="hero-suggestions-list"
                  aria-autocomplete="list"
                  autoComplete="off"
                />
                {query && (
                  <button
                    type="button"
                    className="hero-clear-btn"
                    onClick={() => {
                      setQuery('');
                      setShowSuggestions(false);
                      setHighlightedIndex(-1);
                    }}
                    aria-label="Clear search"
                  >
                    ✕
                  </button>
                )}

                {/* Dropdown suggestions */}
                {showSuggestions && suggestions.length > 0 && (
                  <div
                    id="hero-suggestions-list"
                    className="hero-suggestions-dropdown"
                    role="listbox"
                    aria-label="Service suggestions"
                  >
                    {suggestions.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        role="option"
                        aria-selected={highlightedIndex === idx}
                        className={`hero-suggestion-item ${highlightedIndex === idx ? 'is-highlighted' : ''}`}
                        onClick={() => handleSuggestionClick(s.title)}
                      >
                        <span className="suggestion-icon" aria-hidden="true">{s.icon}</span>
                        <div className="suggestion-info">
                          <span className="suggestion-title">{s.title}</span>
                          <span className="suggestion-tagline">{s.tagline}</span>
                        </div>
                        <span className="suggestion-price">from ₹{s.startingPrice}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button type="submit" className="hero-search-btn">
                <span>Search</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </button>
            </form>

            {/* Popular tags */}
            <div className="hero-popular-searches">
              <span className="popular-label">Trending:</span>
              {POPULAR_SEARCHES.map(({ label, query: searchTerm, icon }) => (
                <button
                  key={label}
                  type="button"
                  className="popular-tag"
                  onClick={() => handleQuickSearch(searchTerm)}
                >
                  <span className="popular-tag-icon" aria-hidden="true">{icon}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* CTA links */}
          <div className="hero-cta-links">
            <Link to="/services" className="hero-cta-btn hero-cta-primary">
              Browse All Services →
            </Link>
            <Link to="/reviews" className="hero-cta-btn hero-cta-ghost">
              Read Customer Reviews
            </Link>
          </div>

          {/* Stats */}
          <div className="hero-stats-row">
            <div className="hero-stat">
              <strong>{services.length}+</strong>
              <span>Service Categories</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>1,200+</strong>
              <span>Verified Professionals</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>{cities.length}</strong>
              <span>Cities Served</span>
            </div>
            <div className="hero-stat-divider" />
            <div className="hero-stat">
              <strong>{averageRating}★</strong>
              <span>Average Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
