import { createSlice } from "@reduxjs/toolkit";
const ApplicationSlice = createSlice({
  name: "Application",
  initialState: {
    appliedJobs: [],
    // Keep the lower-case field as the canonical state shape. Applicants is
    // retained for older components that still read that property.
    applicants: [],
    Applicants: [],
    appliedJobsLoading: false,
    applicantsLoading: false,
    error: null,
  },
  reducers: {
    setAllAppliedJobs: (state, action) => {
      state.appliedJobs = Array.isArray(action.payload) ? action.payload : [];
      state.error = null;
    },
    setAppliedJobsLoading: (state, action) => {
      state.appliedJobsLoading = Boolean(action.payload);
    },
    setAppliedJobsError: (state, action) => {
      state.error = action.payload || null;
      state.appliedJobsLoading = false;
    },
    setAllApplicants: (state, action) => {
      const applicants = Array.isArray(action.payload) ? action.payload : [];
      state.applicants = applicants;
      state.Applicants = applicants;
      state.error = null;
    },
    setApplicantsLoading: (state, action) => {
      state.applicantsLoading = Boolean(action.payload);
    },
    setApplicantsError: (state, action) => {
      state.error = action.payload || null;
      state.applicantsLoading = false;
    },
  },
});
export const {
  setAllAppliedJobs,
  setAppliedJobsLoading,
  setAppliedJobsError,
  setAllApplicants,
  setApplicantsLoading,
  setApplicantsError,
} = ApplicationSlice.actions;
export default ApplicationSlice.reducer;
