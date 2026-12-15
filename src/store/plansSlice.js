import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchPlansApi, fetchCombosApi } from '../api/localservApi';

// createAsyncThunk runs an async function and automatically dispatches
// three actions: pending -> fulfilled (success) or rejected (error).
export const loadPlansAndCombos = createAsyncThunk('plans/load', async () => {
  const [plans, combos] = await Promise.all([fetchPlansApi(), fetchCombosApi()]);
  return { plans, combos };
});

const initialState = {
  plans: [],
  combos: [],
  billingCycle: 'Monthly', // 'Monthly' | 'Yearly'
  status: 'idle',          // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

const plansSlice = createSlice({
  name: 'plans',
  initialState,
  reducers: {
    setBillingCycle(state, action) {
      state.billingCycle = action.payload;
    },
  },
  // extraReducers handles actions created outside the slice (our thunk)
  extraReducers: (builder) => {
    builder
      .addCase(loadPlansAndCombos.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadPlansAndCombos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.plans = action.payload.plans;
        state.combos = action.payload.combos;
      })
      .addCase(loadPlansAndCombos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Something went wrong.';
      });
  },
});

export const { setBillingCycle } = plansSlice.actions;
export default plansSlice.reducer;