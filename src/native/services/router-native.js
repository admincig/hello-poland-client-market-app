import React from 'react';
import { Route, Switch, Redirect } from 'react-router-native';
import routerCommons from '../../shared/services/router-commons'
import Views from '../views';

/**
 * Wraps common router methods with Native components
 *
 * @method
 * @param {Object} config - common router configuration
 */
export default function routerNative(config) {
  const router = {
    Redirect,
    Route,
    Switch,
  };

  return routerCommons(router, Views, config);
};
