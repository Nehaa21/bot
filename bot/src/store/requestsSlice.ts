import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CertificationRequest, RequestsState } from '../types';

const initialState: RequestsState = {
  requests: [],
  loading: false,
  error: null,
  totalCount: 0,
};

const requestsSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    fetchRequestsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchRequestsSuccess: (state, action: PayloadAction<CertificationRequest[]>) => {
      state.loading = false;
      state.requests = action.payload;
      state.totalCount = action.payload.length;
    },
    fetchRequestsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchRequestsStart, fetchRequestsSuccess, fetchRequestsFailure } = requestsSlice.actions;
export default requestsSlice.reducer;