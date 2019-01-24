import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import configureStore from '../../native/store';
import config from '../../config/native.config';

class StoreProvider extends Component {
  constructor(props) {
    super(props);

    const configuredStore = configureStore({ config });

    this.persistor = configuredStore.persistor;
    this.store = configuredStore.store;
  }

  render() {
    return (
      <Provider store={this.store}>
        <PersistGate loading={null} onBeforeLift={() => {}} persistor={this.persistor}>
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
