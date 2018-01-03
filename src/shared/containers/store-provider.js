import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Provider } from 'react-redux';
import { getInitialState } from '../services/redux-commons';
import configureStore from '../../native/store';
import config from '../../config/native.config';

class StoreProvider extends Component {
  componentWillMount() {
    // TODO: refactor when user authenthication will be reqired
    const isAuthorized = config.isAuthorized || false;
    const initialState = getInitialState(config, isAuthorized);
    this.store = configureStore(initialState);
  }
  render() {
    return (
      <Provider store={this.store}>
        {this.props.children}
      </Provider>
    );
  }
}
StoreProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default StoreProvider;
