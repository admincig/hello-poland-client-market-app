import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';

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

const DELETE_SIGHT_ENTRIES = `${prefix}DELETE_SIGHT_ENTRIES`;
const UPDATE_SIGHT_ENTRIES = `${prefix}UPDATE_SIGHT_ENTRIES`;


/*
 * ACTIONS
 */

const deleteSightEntries = (sightId, entries) => ({
  type: DELETE_SIGHT_ENTRIES,
  data: {
    sightId,
    entries,
  },
});

const updateSightEntries = data => ({
  type: UPDATE_SIGHT_ENTRIES,
  data,
});


/*
 * REDUCERS
 */

const initialState = {
  // sightEntries: [],
  sightEntries: emptyArray,
};

function reducer(state = initialState, action) {
  const actions = {
    [DELETE_SIGHT_ENTRIES]: () => {
      const { sightEntries: prevSightEntries } = state;
      const sightEntries = [...prevSightEntries];
      const { data } = action;

      const entryIndex = prevSightEntries.findIndex((sight) => sight.id === data.sightId);

      if (entryIndex !== -1) {
        const sightEntry = sightEntries[entryIndex];

        sightEntry.entries = sightEntry.entries.reduce((next, entry) => {
          const result = [...next];
          const hasEntry = data.entries.some((item) => item.date === entry.date);

          if (!hasEntry) {
            result.push(entry);
          }

          return result;
        }, []);
      }

      return {
        ...state,
        sightEntries,
      }
    },
    [UPDATE_SIGHT_ENTRIES]: () => {
      const { sightEntries: prevSightEntries } = state;
      const sightEntries = [...prevSightEntries];
      const { data } = action;

      const entryIndex = prevSightEntries.findIndex((sight) => sight.id === data.id);

      const entries = data.entries.filter((entry) => entry.quantity && entry.quantity > 0);

      debugger;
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
  DELETE_SIGHT_ENTRIES,
  UPDATE_SIGHT_ENTRIES,
};

export const actions = {
  deleteSightEntries,
  updateSightEntries,
};

export const logic = {

};

export const selectors = {
  getSightEntries,
  getSightEntriesAsTickets,
  getState,
  getTicketsQuantity,
};
