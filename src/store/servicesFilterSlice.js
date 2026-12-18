import { createSlice } from '@reduxjs/toolkit';

// Redux Toolkit slice: only the Services-page filter state lives here.
// (The service list itself stays in data/servicesData.js - it is NOT copied into Redux.)
const initialState = {
  searchTerm: '',     // text typed in the search box
  activeGroup: 'all', // selected category chip ('all' or a filterGroup id)
  sortBy: 'popular',  // 'popular' | 'price-asc' | 'price-desc' | 'rating'
};

const servicesFilterSlice = createSlice({
  name: 'servicesFilter',
  initialState,
  reducers: {
    // createSlice uses Immer, so "mutating" state here is safe:
    // it produces a new state object behind the scenes.
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
    setActiveGroup(state, action) {
      state.activeGroup = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    resetFilters() {
      return initialState;
    },
  },
});

export const { setSearchTerm, setActiveGroup, setSortBy, resetFilters } = servicesFilterSlice.actions;
export default servicesFilterSlice.reducer;
