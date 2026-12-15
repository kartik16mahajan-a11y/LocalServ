import { memo } from 'react';

// Small reusable card for one number on the dashboard.
// memo(): React skips re-rendering it when icon/value/label did not change.
function StatCard({ icon, value, label }) {
  return (
    <div className="stat-card">
      <span className="stat-card-icon">{icon}</span>
      <span className="stat-card-value">{value}</span>
      <span className="stat-card-label">{label}</span>
    </div>
  );
}

export default memo(StatCard);