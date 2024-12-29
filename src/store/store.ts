import { configureStore } from '@reduxjs/toolkit'

import loanFormReducer from '@Components/LoanForm/loanFormSlice'

export const store = configureStore({
  reducer: {
    loanForm: loanFormReducer,
  }
})

// Infer the `RootState`,  `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store