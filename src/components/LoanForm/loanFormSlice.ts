import { createSlice } from '@reduxjs/toolkit'
import MyServiceClient from '@/api/client';
import { RequestState } from '@/store/constants';
import { createAppAsyncThunk } from '@/store/withTypes';
import type { RootState } from '@/store/store'

import { FormModuleConfig, LoanPayload } from './types';

const defaultFormFields: LoanPayload = {
  Loan: {},
  Borrower: {}
};

export const fetchFormConfig = createAppAsyncThunk(
  'loanForm/fetchFormConfig',
  async () => {
    const response = await MyServiceClient.getLoanFormConfig()
    return response as Array<FormModuleConfig>
  }
);

export const fetchLoanFields = createAppAsyncThunk(
  'loanForm/fetchLoanFields',
  async (loanId?: string) => {
    const response = await MyServiceClient.getLoan(loanId);
    if (response) {
      return response as LoanPayload;
    }
    return defaultFormFields;
  }
);

export const saveLoanFields = createAppAsyncThunk(
  'loanForm/saveLoanFields',
  async (newValues: LoanPayload) => {
    await MyServiceClient.patchLoanFields(newValues);
  }
);

// Define a type for the slice state
export interface LoanFormState {
  config: Array<FormModuleConfig> | null,
  fields: LoanPayload | null,
  status: RequestState,
  error: string | null
}

// Define the initial state using that type
const initialState: LoanFormState = {
  config: null,
  fields: null,
  status: RequestState.IDLE,
  error: null
}

export const loanFormSlice = createSlice({
  name: 'loanForm',
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchFormConfig.pending, (state) => {
        state.status = RequestState.PENDING
      })
      .addCase(fetchFormConfig.fulfilled, (state, action) => {
        state.status = RequestState.SUCCEEDED
        state.error = null
        state.config = action.payload
      })
      .addCase(fetchFormConfig.rejected, (state, action) => {
        state.status = RequestState.FAILED
        state.error = action.error.message
          ?? `Encountered an unknown error. \
          Please reload to try again.`
      })
      .addCase(fetchLoanFields.pending, (state) => {
        state.status = RequestState.PENDING
      })
      .addCase(fetchLoanFields.fulfilled, (state, action) => {
        state.status = RequestState.SUCCEEDED
        state.error = null
        state.fields = action.payload
      })
      .addCase(fetchLoanFields.rejected, (state, action) => {
        state.status = RequestState.FAILED
        state.error = action.error.message
          ?? `Encountered an unknown error. \
          Please reload to try again.`
      })
      .addCase(saveLoanFields.pending, (state) => {
        state.status = RequestState.PENDING
      })
      .addCase(saveLoanFields.fulfilled, (state) => {
        state.status = RequestState.SUCCEEDED
        state.error = null
      })
      .addCase(saveLoanFields.rejected, (state, action) => {
        state.status = RequestState.FAILED
        state.error = action.error.message
          ?? 'Encountered an unknown error. Please try again.'
      })
  }
})

// Other code such as selectors can use the imported `RootState` type
export const selectLoanFormStatus = (state: RootState) => state.loanForm.status
export const selectLoanFormError = (state: RootState) => state.loanForm.error
export const selectLoanFormConfig = (state: RootState) => state.loanForm.config
export const selectLoanFields = (state: RootState) => state.loanForm.fields

export default loanFormSlice.reducer