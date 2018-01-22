import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';
import _includes from 'lodash/includes';

export const name = 'cart';
const prefix = `shared/${name}/`;
// store debounce time in a variable to keep fetchSearchLogic and clearSearchLogic in sync
const debounceTime = 500;
// use always the same empty array reference for shallow equality check
const emptyArray = [
  {
    id: 1,
    name: 'Kolejkowo',
    city: 'Wrocław',
    entries: [
      {
        id: 1,
        name: 'Normalny',
        price: 500,
        quantity: 3,
        date: '2018-01-18T01:00:00+01:00',
      },
      {
        id: 2,
        name: 'Ulgowy',
        price: 300,
        quantity: 3,
        date: '2018-01-18T01:00:00+01:00',
      },
      {
        id: 1,
        name: 'Normalny',
        price: 500,
        quantity: 10,
        date: '2018-01-25T01:00:00+01:00',
      },
    ],
  },
  {
    id: 2,
    name: 'ZOO Wrocław',
    city: 'Wrocław',
    entries: [
      {
        id: 1,
        name: 'Normalny',
        price: 2000,
        quantity: 1,
        date: '2018-01-20T01:00:00+01:00',
      },
    ],
  },
];

/*
 * TYPES
 */

const ADD_ENTRIES = `${prefix}ADD_ENTRIES`;
const ADD_TICKETS = `${prefix}ADD_TICKETS`;
const REMOVE_ENTRIES = `${prefix}REMOVE_ENTRIES`;


/*
 * ACTIONS
 */

const addEntries = data => ({
  type: ADD_ENTRIES,
  data,
});

const addTickets = data => ({
  type: ADD_TICKETS,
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
  sightEntries: [],
  // sightEntries: emptyArray,
};

function reducer(state = initialState, action) {
  const actions = {
    [ADD_ENTRIES]: () => ({
      ...state,
    }),
    [ADD_TICKETS]: () => {
      const { sightEntries: prevSightEntries } = state;
      const { data } = action;
      const sightEntries = [...prevSightEntries];

      const entryIndex = prevSightEntries.findIndex((sight) => sight.id === data.id);

      const entries = data.entries.filter((entry) => entry.quantity && entry.quantity > 0);

      if (entryIndex !== -1) {
        sightEntries[entryIndex].entries.push(...entries);
      } else {
        sightEntries.push({
          ...data,
          entries,
        });
      }

      return {
        ...state,
        sightEntries,
      };
    },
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

const getSightEntriesAsTickets = state => {
  const sightEntries = getSightEntries(state);

  return sightEntries.reduce((next, sight) => {
    const { city, id, name } = sight;

    const tickets = sight.entries.reduce((next, entry) => {
      let result = {...next};

      if (next[entry.date]) {
        result[entry.date].push(entry);
      } else {
        result[entry.date] = [entry];
      }

      return result;
    }, {});

    const result = Object.values(tickets).map((entries) => ({
      city,
      entries,
      id,
      name,
    }));

    return [
      ...next,
      ...result,
    ];
  }, []);
};

const getTicketsQuantity = (state) => getSightEntriesAsTickets(state).length;

/*
 * EXPORTS
 */

export default reducer;

export const types = {
  ADD_ENTRIES,
  ADD_TICKETS,
  REMOVE_ENTRIES,
};

export const actions = {
  addEntries,
  addTickets,
  removeEntries,
};

export const logic = {

};

export const selectors = {
  getSightEntries,
  getSightEntriesAsTickets,
  getState,
  getTicketsQuantity,
};
