import { configureStore } from '@reduxjs/toolkit';
import servicesFilterReducer from './servicesFilterSlice';
import plansReducer from './plansSlice';

// A function, so tests can create a fresh store for every test.
export const createStore = () =>
  configureStore({
    reducer: {
      servicesFilter: servicesFilterReducer,
      plans: plansReducer,
    },
  });

export const store = createStore();