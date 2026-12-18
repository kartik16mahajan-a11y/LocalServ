import reducer, {
  setSearchTerm,
  setActiveGroup,
  setSortBy,
  resetFilters,
} from './servicesFilterSlice';

describe('servicesFilterSlice', () => {
  it('returns the initial state', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({
      searchTerm: '',
      activeGroup: 'all',
      sortBy: 'popular',
    });
  });

  it('updates searchTerm, activeGroup, and sortBy', () => {
    let state = reducer(undefined, setSearchTerm('plumber'));
    state = reducer(state, setActiveGroup('repairs'));
    state = reducer(state, setSortBy('price-asc'));

    expect(state).toEqual({
      searchTerm: 'plumber',
      activeGroup: 'repairs',
      sortBy: 'price-asc',
    });
  });

  it('resets filters back to initial state', () => {
    const modified = { searchTerm: 'ac', activeGroup: 'tech', sortBy: 'rating' };
    expect(reducer(modified, resetFilters())).toEqual({
      searchTerm: '',
      activeGroup: 'all',
      sortBy: 'popular',
    });
  });
});
