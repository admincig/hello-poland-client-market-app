import React from 'react';
import StoreProvider from '../shared/containers/store-provider';
import App from './app';

const Main = () => (
  <StoreProvider>
    <App />
  </StoreProvider>
);

export default Main;
