import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';

export const name = 'header';
const prefix = `layout/${name}/`;

/*
 * TYPES
 */

const SET_TITLE = `${prefix}SET_TITLE`;

/*
 * ACTIONS
 */

const setTitle = title => ({
  type: SET_TITLE,
  payload: {
    title,
  },
});

/*
 * REDUCERS
 */

const initialState = {
  title: '',
};

function reducer(state = initialState, action) {
  const actions = {
    [SET_TITLE]: () => ({
      title: action.payload.title,
    }),
  };

  return (actions[action.type] && actions[action.type]()) || state;
}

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
const getTitle = state => getState(state).title || '';

/*
 * EXPORTS
 */

export default reducer;

export const types = {
  SET_TITLE,
};

export const actions = {
  setTitle,
};

export const selectors = {
  getState,
  getTitle,
};
