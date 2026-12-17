// REST API helpers (fetch + async/await).
// Plans and combos are served as JSON files from /public/api.

const BASE = import.meta.env.BASE_URL; // "/" by default

// Every request goes through this one function.
// fetch() does NOT throw on 404/500, so we check response.ok ourselves.
async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

export const fetchPlansApi = () => getJSON(`${BASE}api/plans.json`);
export const fetchCombosApi = () => getJSON(`${BASE}api/combos.json`);

// Third-party API: India Post pincode lookup (used in Provider Dashboard).
// Returns an array of places (empty array when pincode is not found).
export async function lookupPincode(pincode) {
  const base = import.meta.env.VITE_PINCODE_API || 'https://api.postalpincode.in/pincode';
  const data = await getJSON(`${base}/${encodeURIComponent(pincode)}`);
  const result = data[0];
  if (!result || result.Status !== 'Success' || !result.PostOffice?.length) return [];

  return result.PostOffice.map((po) => ({
    name: po.Name,
    district: po.District,
    state: po.State,
  }));
}
