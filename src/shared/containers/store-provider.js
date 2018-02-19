import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { getInitialState } from '../services/redux-commons';
import configureStore from '../../native/store';
import config from '../../config/native.config';

class StoreProvider extends Component {
  componentWillMount() {
    // TODO: refactor when user authenthication will be reqired
    const isAuthenticated = config.isAuthenticated || false;
    const initialState = getInitialState(config, isAuthenticated);
    const configuredStore = configureStore(initialState);

    this.persistor = configuredStore.persistor;
    this.store = configuredStore.store;
  }

  componentDidMount() {
    this.persistor.purge();
  }

  render() {
    return (
      <Provider store={this.store}>
        <PersistGate loading={null} onBeforeLift={() => console.log('before lift')} persistor={this.persistor}>
          {this.props.children}
        </PersistGate>
      </Provider>
    );
  }
}
StoreProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default StoreProvider;
