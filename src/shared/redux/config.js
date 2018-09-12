import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';
import _find from 'lodash/find';
import _isEqual from 'lodash/isEqual';
import _isNumber from 'lodash/isNumber';
import _isString from 'lodash/isString';

import { types as authTypes } from '@hello-poland/commons/redux/profile';

export const name = 'config';
const prefix = `shared/${name}/`;

/*
 * TYPES
 */

const FETCH_CONFIG = `${prefix}FETCH_CONFIG`;
const FETCH_CONFIG_SUCCESS = `${prefix}FETCH_CONFIG_SUCCESS`;
const FETCH_CONFIG_CANCEL = `${prefix}FETCH_CONFIG_CANCEL`;
const FETCH_VIEWS = `${prefix}FETCH_VIEWS`;
const FETCH_VIEWS_SUCCESS = `${prefix}FETCH_VIEWS_SUCCESS`;
const FETCH_VIEWS_CANCEL = `${prefix}FETCH_VIEWS_CANCEL`;

/*
 * HELPERS
 */

/**
 * Parses redirection value to URL string
 *
 * @method
 * @param {(number|string|undefined)} value
 * @param {Object} views
 * @returns {(string|null|undefined)}
 */
const parseRedirection = (value, views) => {
  if (value !== undefined) {
    let result = value;

    if (_isNumber(result)) {
      result = views && views[value] && views[value].path;
    }

    return _isString(result) ? result : null;
  }

  return value;
};


/*
 * ACTIONS
 */

const fetchConfigSuccess = data => ({
  type: FETCH_CONFIG_SUCCESS,
  data,
});

const fetchConfig = options => ({
  type: FETCH_CONFIG,
  payload: {
    url: '/config',
    method: 'get',
    ...options,
  },
});

const fetchConfigCancel = () => ({
  type: FETCH_CONFIG_CANCEL,
});

const fetchViewsSuccess = data => ({
  type: FETCH_VIEWS_SUCCESS,
  data,
});

const fetchViews = options => ({
  type: FETCH_VIEWS,
  payload: {
    url: '/config/views',
    method: 'get',
    ...options,
  },
});

const fetchViewsCancel = () => ({
  type: FETCH_VIEWS_CANCEL,
});


/*
 * REDUCERS
 */

const initialState = {};

function reducer(state = initialState, action) {
  function appendActionData(currentState, data) {
    return _isEqual(data, currentState) ? currentState : ({ ...currentState, ...data });
  }

  const actions = {
    [FETCH_CONFIG_SUCCESS]: () => appendActionData(state, action.data),
    [FETCH_VIEWS_SUCCESS]: () => appendActionData(state, action.data),
  };

  return (actions[action.type] && actions[action.type]()) || state;
}

/*
 * LOGIC
 */

const fetchConfigLogic = createLogic({
  type: FETCH_CONFIG,
  cancelType: [FETCH_CONFIG_CANCEL],
  latest: true,
  async process({ action: { payload }, httpClient, cancelled$ }) {
    const { data } = await httpClient.cancellable(payload, cancelled$);

    return fetchConfigSuccess(data);
  },
});

const fetchViewsLogic = createLogic({
  type: FETCH_VIEWS,
  cancelType: [FETCH_VIEWS_CANCEL],
  latest: true,
  async process({ action: { payload }, httpClient, cancelled$ }) {
    const { data } = await httpClient.cancellable(payload, cancelled$);

    return fetchViewsSuccess(data);
  },
});

const fetchViewsOnAuthChangeLogic = createLogic({
  type: [
    authTypes.LOGOUT_SUCCESS,
    authTypes.LOGIN_SUCCESS,
  ],
  cancelType: [FETCH_VIEWS_CANCEL],
  latest: true,
  process() {
    return fetchViews();
  },
});

/*
 * SELECTORS
 */

/**
 * Returns state
 *
 * @method
 * @param {object} state
 * @return {object}
 */
const getState = state => state[name];

/**
 * Returns application config
 *
 * @method
 * @param {object} state
 * @returns {object}
 */
const getAppConfig = state => getState(state).app || {};

/**
 * Returns redirects from state
 *
 * @method
 * @param {Object} state
 * @return {Array}
 */
const getRedirects = state => getState(state).redirects || [];

/**
 * Returns views from state
 *
 * @method
 * @param {Object} state
 * @return {Object}
 */
const getViews = state => getState(state).views || {};

/**
 * Returns parsed redirects
 *
 * @method
 * @param {Object} state
 * @return {Array}
 */
const getParsedRedirects = createSelector(
  [
    getRedirects,
    getViews,
  ],
  (redirects, views) => redirects.map((redirection) => {
    const from = parseRedirection(redirection.from, views);
    const to = parseRedirection(redirection.to, views);

    if (from === null || to === null) {
      // eslint-disable-next-line no-console
      console.warn(`Could not parse redirection with id ${redirection.id}.`);
      return null;
    }

    return {
      ...redirection,
      from,
      to,
    };
  }).filter(item => item !== null),
);

/**
 * Returns view definition from state
 *
 * @method
 * @param {Object} state
 * @param {string} viewName
 * @return {Object|undefined}
 */
const getViewByName = (state, viewName) => {
  const views = getViews(state);
  return _find(views, { component: viewName });
};

/**
 * Get view elements list
 *
 * @method
 * @param {object} state
 * @param {string} viewName
 * @returns {string[]}
 */
const getElements = createSelector(
  [getViewByName],
  view => (view && view.elements) || [],
);


/**
 * Returns subviews of given view
 *
 * @method
 * @param {Object} state
 * @param {string} viewName
 * @return {Array}
 */
const getSubviews = (state, viewName) => {
  const view = getViewByName(state, viewName);
  if (view) {
    const views = getViews(state);
    return view.subviews.map(id => views[id]).filter(item => item !== undefined);
  }
  return [];
};

/**
 * Returns list of views from state
 *
 * @method
 * @param {object} state
 * @return {array}
 */
const getViewsAsArray = createSelector(
  [getViews],
  (views) => {
    const ids = Object.keys(views);
    return ids.map(id => views[id]);
  },
);

/**
 * Get list of view URLs
 *
 * @method getViewUrlMap
 * @param {object} state
 * @param {string[]} viewNames
 * @returns {object}
 */
const getViewUrlMap = (state, viewNames = []) => {
  if (!state) {
    throw state[name];
  }

  return viewNames.reduce((urlMap, viewName) => {
    const view = getViewByName(state, viewName);
    const next = urlMap;

    if (view && view.component === viewName) {
      next[viewName] = view.path;
    }

    return next;
  }, {});
};

/*
 * EXPORTS
 */

export default reducer;

export const helpers = {
  parseRedirection,
};

export const types = {
  FETCH_CONFIG_SUCCESS,
  FETCH_CONFIG,
  FETCH_CONFIG_CANCEL,
  FETCH_VIEWS_SUCCESS,
  FETCH_VIEWS,
  FETCH_VIEWS_CANCEL,
};

export const actions = {
  fetchConfigSuccess,
  fetchConfig,
  fetchConfigCancel,
  fetchViewsSuccess,
  fetchViews,
  fetchViewsCancel,
};

export const logic = {
  fetchConfigLogic,
  fetchViewsLogic,
  fetchViewsOnAuthChangeLogic,
};

export const selectors = {
  getAppConfig,
  getElements,
  getState,
  getRedirects,
  getViews,
  getParsedRedirects,
  getSubviews,
  getViewByName,
  getViewUrlMap,
  getViewsAsArray,
};
