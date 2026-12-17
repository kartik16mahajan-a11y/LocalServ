import { useEffect, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadPlansAndCombos, setBillingCycle } from '../../store/plansSlice';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useToast } from '../../context/ToastContext';
import { formatPrice } from '../../utils/format';
import './PlansPage.css';

function PlansPage() {
  const { currentUser, openAuth, updateUser } = useAuth();
  const { startBooking } = useData();
  const { showToast } = useToast();

  // Redux Toolkit: read the plans state and get dispatch to change it
  const dispatch = useDispatch();
  const { plans, combos, billingCycle, status, error } = useSelector((state) => state.plans);

  // Fetch plans + combos from the REST API the first time the page opens
  useEffect(() => {
    if (status === 'idle') dispatch(loadPlansAndCombos());
  }, [status, dispatch]);

  // Plan the logged-in user has chosen (guests and providers see none)
  const activePlanId = currentUser?.role === 'user' ? currentUser.plan : null;

  // useMemo: work out the saved amount for each combo only when combos change
  const combosWithSavings = useMemo(
    () => combos.map((c) => ({ ...c, savedAmount: c.originalPrice - c.bundlePrice })),
    [combos]
  );

  const handleChoosePlan = useCallback(
    (plan) => {
      if (!currentUser) {
        showToast('Please login to choose a plan.', 'info');
        openAuth('login', 'user');
      } else if (currentUser.role === 'provider') {
        showToast('Plans are available for user accounts only.', 'error');
      } else {
        updateUser({ plan: plan.id });
        showToast(`You are now on ${plan.name}.`);
      }
    },
    [currentUser, openAuth, updateUser, showToast]
  );

  // A combo is booked like a normal service
  const handleBookCombo = (combo) => {
    startBooking({
      id: combo.id,
      serviceId: combo.serviceId,
      title: combo.title,
      icon: combo.icon,
      startingPrice: combo.bundlePrice,
    });
  };

  // ---- the 4 states of an API call: loading, error, empty, success ----
  let content;
  if (status === 'idle' || status === 'loading') {
    content = (
      <div className="api-state" role="status">
        <div className="api-spinner" />
        <p>Loading plans and combos...</p>
      </div>
    );
  } else if (status === 'failed') {
    content = (
      <div className="api-state api-state-error" role="alert">
        <p>Could not load plans: {error}</p>
        <button type="button" className="btn btn-primary" onClick={() => dispatch(loadPlansAndCombos())}>
          Try again
        </button>
      </div>
    );
  } else if (plans.length === 0 && combos.length === 0) {
    content = (
      <div className="api-state">
        <p>No plans are available right now. Please check back soon.</p>
      </div>
    );
  } else {
    content = (
      <>
        <div className="plans-grid">
          {plans.map((plan) => {
            const price = billingCycle === 'Monthly' ? plan.monthly : plan.yearly;
            const isCurrent = activePlanId === plan.id;
            return (
              <div
                key={plan.id}
                className={`plan-card ${plan.popular ? 'popular-card' : ''} ${isCurrent ? 'active-tier' : ''}`}
              >
                {plan.popular && <span className="badge-popular">Most Popular</span>}
                <div className="plan-card-header">
                  <h3 className="plan-name">{plan.name}</h3>
                  <p className="plan-desc">{plan.description}</p>
                  <div className="plan-price-wrap">
                    {price === 0 ? (
                      <span className="amount">Free</span>
                    ) : (
                      <>
                        <span className="currency">₹</span>
                        <span className="amount">{price.toLocaleString('en-IN')}</span>
                      </>
                    )}
                    <span className="period">
                      {price === 0 ? 'forever' : billingCycle === 'Monthly' ? '/month' : '/year'}
                    </span>
                  </div>
                </div>

                <div className="plan-divider" />

                <ul className="plan-feature-list">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <span className="check-icon">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`plan-cta-btn ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}
                  disabled={isCurrent}
                  onClick={() => handleChoosePlan(plan)}
                >
                  {isCurrent ? 'Current Plan' : price === 0 ? 'Choose Free Plan' : `Choose ${plan.name.replace('LocalServ ', '')}`}
                </button>
              </div>
            );
          })}
        </div>

        <section className="combos-wrapper" aria-labelledby="combos-heading">
          <div className="combos-header">
            <span className="section-badge">Value Bundles</span>
            <h2 className="combos-title" id="combos-heading">Economical Service Combos</h2>
            <p className="combos-desc">Bundle everyday services together and enjoy instant savings.</p>
          </div>

          <div className="combos-grid">
            {combosWithSavings.map((combo) => (
              <div className="combo-card" key={combo.id}>
                <div className="combo-top">
                  <div className="combo-icon">{combo.icon}</div>
                  <span className="save-badge">{combo.save}</span>
                </div>
                <h4 className="combo-name">{combo.title}</h4>
                <p className="combo-detail">{combo.desc}</p>
                <p className="combo-saved">You save {formatPrice(combo.savedAmount)}</p>

                <div className="combo-footer">
                  <div className="combo-pricing">
                    <span className="original-price">{formatPrice(combo.originalPrice)}</span>
                    <span className="bundle-price">{formatPrice(combo.bundlePrice)}</span>
                  </div>
                  <button type="button" className="combo-book-btn" onClick={() => handleBookCombo(combo)}>
                    Book Combo
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </>
    );
  }

  return (
    <div className="plans-page-root">
      <div className="plans-page-header">
        <div className="container">
          <span className="section-badge">Membership & Savings</span>
          <h1 className="section-title">Transparent Membership & Combos</h1>
          <p className="section-subtitle">
            Unlock exclusive discounts, zero inspection fees and priority arrival with LocalServ Premium.
          </p>

          <div className="billing-toggle-container">
            <div className="billing-toggle" role="group" aria-label="Billing cycle">
              <button
                type="button"
                className={billingCycle === 'Monthly' ? 'toggle-btn active' : 'toggle-btn'}
                aria-pressed={billingCycle === 'Monthly'}
                onClick={() => dispatch(setBillingCycle('Monthly'))}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                className={billingCycle === 'Yearly' ? 'toggle-btn active' : 'toggle-btn'}
                aria-pressed={billingCycle === 'Yearly'}
                onClick={() => dispatch(setBillingCycle('Yearly'))}
              >
                Yearly Billing <span className="discount-pill">Save 30%</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container">{content}</div>
    </div>
  );
}

export default PlansPage;