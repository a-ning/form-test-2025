/**
 * taken from:
 * https://testing-library.com/docs/react-testing-library/setup
 * https://redux.js.org/usage/writing-tests
 */

import React from 'react'
import { Provider } from 'react-redux';
import { MantineProvider } from '@mantine/core';
import { render, RenderOptions } from '@testing-library/react'
import type { AppStore, RootState } from '../src/store/store'
import { configureStore } from '@reduxjs/toolkit';

const setupStore = (preloadedState?: Partial<RootState>) => {
  return configureStore({
    reducer: {},
    preloadedState
  })
};

// This type interface extends the default options for render from RTL, as well
// as allows the user to specify other things such as initialState, store.
interface ExtendedRenderOptions extends Omit<RenderOptions, 'queries'> {
  preloadedState?: Partial<RootState>
  store?: AppStore
}

export const renderWithProviders = (
  ui: React.ReactElement,
  extendedRenderOptions: ExtendedRenderOptions = {}
) => {
  const {
    preloadedState = {},
    // Automatically create a store instance if no store was passed in
    store = setupStore(preloadedState),
    ...renderOptions
  } = extendedRenderOptions

  const Wrapper = ({ children }) => (
    <Provider store={store}>
      <MantineProvider>
        {children}
      </MantineProvider>
    </Provider>
  )

  // Return an object with the store and all of RTL's query functions
  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...renderOptions })
  }
};