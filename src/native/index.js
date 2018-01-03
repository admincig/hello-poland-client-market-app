import React from 'react';
import { NativeRouter as Router } from 'react-router-native';
import StoreProvider from '../shared/containers/store-provider';
import App from './app';

const Main = () => (
  <Router>
    <StoreProvider>
      <App />
    </StoreProvider>
  </Router>
);

export default Main;
