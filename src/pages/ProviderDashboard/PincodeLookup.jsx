import { useState } from 'react';
import { lookupPincode } from '../../api/localservApi';

// Third-party REST API demo with idle, loading, error, empty and success states.
function PincodeLookup({ onPick }) {
  const [pincode, setPincode] = useState('');
  const [status, setStatus] = useState('idle');
  const [places, setPlaces] = useState([]);
  const [message, setMessage] = useState('');

  const handleSearch = async () => {
    if (!/^\d{6}$/.test(pincode)) {
      setStatus('error');
      setMessage('Enter a valid 6-digit pincode.');
      return;
    }

    setStatus('loading');
    setMessage('');
    try {
      const result = await lookupPincode(pincode);
      setPlaces(result);
      setStatus(result.length === 0 ? 'empty' : 'success');
    } catch {
      setStatus('error');
      setMessage('Could not reach the pincode service. Check your internet and try again.');
    }
  };

  return (
    <div className="pincode-box">
      <div className="summary-label">FIND YOUR SERVICE AREA BY PINCODE</div>
      <div className="skill-add-row">
        <input
          className="skill-add-input"
          placeholder="e.g. 160055"
          value={pincode}
          maxLength={6}
          inputMode="numeric"
          aria-label="Pincode"
          onChange={(event) => setPincode(event.target.value.replace(/\D/g, ''))}
        />
        <button type="button" className="skill-add-btn" onClick={handleSearch} disabled={status === 'loading'}>
          {status === 'loading' ? 'Searching...' : 'Search'}
        </button>
      </div>

      {status === 'error' && <p className="field-error" role="alert">{message}</p>}
      {status === 'empty' && <p className="muted-text">No area found for this pincode.</p>}
      {status === 'success' && (
        <div className="skills-container">
          {places.map((place) => (
            <button
              type="button"
              className="skill-chip"
              key={`${place.name}-${place.district}`}
              onClick={() => onPick(`${place.name}, ${place.district}`)}
            >
              {place.name}, {place.district}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default PincodeLookup;
