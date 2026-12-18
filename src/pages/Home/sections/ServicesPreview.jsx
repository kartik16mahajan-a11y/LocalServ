import { Link } from 'react-router-dom';
import { useData } from '../../../context/DataContext';
import { formatPrice } from '../../../utils/format';

function ServicesPreview() {
  const { services, loading, startBooking } = useData();

  // Only 4 popular services on the homepage keeps it clean
  const popularServices = services.filter((s) => s.popular).slice(0, 4);

  return (
    <section className="services-preview-section section-wrapper">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">On-Demand Services</span>
          <h2 className="section-title">Most Popular Professional Services</h2>
          <p className="section-subtitle">
            Instant booking for everyday repair, cleaning and lifestyle needs.
          </p>
        </div>

        <div className="preview-cards-grid">
          {loading
            ? Array.from({ length: 4 }).map((_, idx) => (
                <div key={idx} className="preview-card preview-card-skeleton" aria-hidden="true">
                  <div className="skeleton-media" />
                  <div className="skeleton-line skeleton-title" />
                  <div className="skeleton-line skeleton-sub" />
                </div>
              ))
            : popularServices.map((service) => (
                <div key={service.id} className="preview-card">
                  <div className="preview-card-media">
                    {service.image ? (
                      <img
                        src={service.image}
                        alt={service.title}
                        className="preview-card-img"
                        loading="lazy"
                      />
                    ) : (
                      <div className="preview-icon-fallback">{service.icon}</div>
                    )}
                    <span className="preview-media-category">{service.categoryLabel || 'Service'}</span>
                    <span className="preview-eta-pill">{service.eta}</span>
                  </div>

                  <div className="preview-card-body">
                    <div className="preview-rating-row">
                      <span className="preview-star">★</span>
                      <strong>{service.rating}</strong>
                      <span>({service.reviewsCount.toLocaleString('en-IN')} reviews)</span>
                    </div>

                    <h3 className="preview-card-title">{service.title}</h3>
                    <p className="preview-card-tagline">{service.tagline}</p>

                    <div className="preview-card-footer">
                      <div className="preview-pricing">
                        <span className="preview-price-label">Starts at</span>
                        <span className="preview-price-val">
                          {formatPrice(service.startingPrice)}
                          <span className="preview-price-unit"> /{service.priceUnit}</span>
                        </span>
                      </div>
                      <button type="button" className="preview-book-btn" onClick={() => startBooking(service)}>
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
        </div>

        <div className="view-all-services-bar">
          <Link to="/services" className="view-all-services-btn">
            <span>Explore all {services.length} services</span>
            <span>→</span>
          </Link>
        </div>

        <div className="home-plans-banner">
          <div className="plans-banner-text">
            <h3>Save up to 25% on every booking with Membership</h3>
            <p>Priority dispatch, zero inspection fees and extended damage cover.</p>
          </div>
          <Link to="/plans" className="plans-banner-btn">View Plans & Combos →</Link>
        </div>
      </div>
    </section>
  );
}

export default ServicesPreview;
