import { formatDate, formatPrice } from '../../../utils/format';

// One booking card. Used for requests, active jobs and completed jobs.
// Props: booking (data), children (the buttons/notes that differ per list).
// "children" is component composition: the parent decides what goes inside.
function JobCard({ booking, children }) {
  return (
    <div className="job-card">
      <div className="job-card-header">
        <div className="job-card-title">
          {booking.icon} {booking.serviceTitle} <small>#{booking.id}</small>
        </div>
        <div className="job-card-budget">{formatPrice(booking.totalAmount)}</div>
      </div>
      <div className="job-card-meta">
        <span>📍 {booking.address}</span>
        <span>📅 {formatDate(booking.date)}</span>
        <span>🕐 {booking.timeSlot}</span>
        <span>👤 {booking.customerName}</span>
      </div>
      {children}
    </div>
  );
}

export default JobCard;