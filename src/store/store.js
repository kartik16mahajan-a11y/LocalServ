import { configureStore } from '@reduxjs/toolkit';
import servicesFilterReducer from './servicesFilterSlice';

// The one Redux store for the app. Everything else (auth, bookings, toasts)
// still uses the Context API.
export const store = configureStore({
  reducer: {
    servicesFilter: servicesFilterReducer, // state.servicesFilter = { searchTerm, activeGroup, sortBy }
  },
});
