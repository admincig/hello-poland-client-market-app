import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { Provider } from 'react-redux';
import { getInitialState } from '../services/redux-commons';
import configureStore from '../../native/store';

class StoreProvider extends Component {
  componentWillMount() {
    const config = {
      app: {
        axios: {
          baseURL: '/api/',
        },
      },
      redirects: [
        {
          id: 901,
          from: '/',
          to: 201,
        }
      ],
      views: {
        201: {
          id: 201,
          component: 'FacilityList',
          path: '/facility',
          subviews: [],
          elements: [],
        },
      },
    };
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
