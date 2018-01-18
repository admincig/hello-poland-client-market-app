import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';

export const name = 'cart';
const prefix = `shared/${name}/`;
// store debounce time in a variable to keep fetchSearchLogic and clearSearchLogic in sync
const debounceTime = 500;
// use always the same empty array reference for shallow equality check
const emptyArray = [];

/*
 * TYPES
 */

const ADD_ENTRIES = `${prefix}ADD_ENTRIES`;
const REMOVE_ENTRIES = `${prefix}REMOVE_ENTRIES`;


/*
 * ACTIONS
 */

const addEntries = data => ({
  type: ADD_ENTRIES,
  data,
});

const removeEntries = data => ({
  type: REMOVE_ENTRIES,
  data,
});


/*
 * REDUCERS
 */

const initialState = {
  sightEntries: emptyArray,
};

function reducer(state = initialState, action) {
  const actions = {
    [ADD_ENTRIES]: () => ({
      ...state,
    }),
    [REMOVE_ENTRIES]: () => ({
      ...state,
    }),
  };

  return (actions[action.type] && actions[action.type]()) || state;
}


/*
 * LOGIC
 */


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

const getSightEntries = state => getState(state).sightEntries;

const getTicketsCount = createSelector(
  [
    getSightEntries,
  ],
  (sightEntries) => sightEntries.reduce((next, sight) => {
    const entries = sight.entries.reduce((next, entry) => {
      const result = next;

      if (entry.date && result.indexOf(entry.date) === -1) {
        result.push(entry.date);
      }

      return result;
    }, []);

    return next + entries.length;
  }, 0)
);

/*
 * EXPORTS
 */

export default reducer;

export const types = {
  ADD_ENTRIES,
  REMOVE_ENTRIES,
};

export const actions = {
  addEntries,
  removeEntries,
};

export const logic = {

};

export const selectors = {
  getSightEntries,
  getState,
  getTicketsCount,
};
