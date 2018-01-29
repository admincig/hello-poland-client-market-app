import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';

export const name = 'order';
const prefix = `shared/${name}/`;


/*
 * TYPES
 */

const CLEAR_ORDER = `${prefix}CLEAR_ORDER`;
const SEND_ORDER = `${prefix}SEND_ORDER`;
const SEND_ORDER_CANCEL = `${prefix}SEND_ORDER_CANCEL`;
const SEND_ORDER_FAILURE = `${prefix}SEND_ORDER_FAILURE`;
const SEND_ORDER_SUCCESS = `${prefix}SEND_ORDER_SUCCESS`;
const UPDATE_DETAILS = `${prefix}UPDATE_DETAILS`;
const UPDATE_ENTRIES = `${prefix}UPDATE_ENTRIES`;


/*
 * ACTIONS
 */

clearOrder = () => ({
  type: CLEAR_ORDER,
});

sendOrder = (data, options) => ({
  type: SEND_ORDER,
  payload: {
    url: '/orders',
    method: 'post',
    ...options,
    data,
  },
});

sendOrderCancel = () => ({
  type: SEND_ORDER_CANCEL,
});

sendOrderFailure = (error, data) => ({
  type: SEND_ORDER_FAILURE,
  data,
  error,
});

sendOrderSuccess = data => ({
  type: SEND_ORDER_SUCCESS,
  data,
});

const updateDetails = data => ({
  type: UPDATE_DETAILS,
  data,
});

const updateEntries = data => ({
  type: UPDATE_ENTRIES,
  data,
});


/*
 * REDUCERS
 */

const initialState = {
  details: {},
  entries: [],
  orderHash: '',
  error: null,
};

function reducer(state = initialState, action) {
  const actions = {
    [CLEAR_ORDER]: () => ({
      ...initialState,
    }),
    [SEND_ORDER_FAILURE]: () => ({
      ...state,
      data: action.data,
      error: action.error,
    }),
    [SEND_ORDER_SUCCESS]: () => ({
      ...state,
      orderHash: action.data,
    }),
    [UPDATE_DETAILS]: () => ({
      ...state,
      details: {
        ...state.details,
        ...action.data,
      },
    }),
    [UPDATE_ENTRIES]: () => ({
      ...state,
      entries: action.data,
    }),
  };

  return (actions[action.type] && actions[action.type]()) || state;
}


/*
 * LOGIC
 */

const sendOrderLogic = createLogic({
  type: SEND_ORDER,
  cancelType: [
    SEND_ORDER_CANCEL,
  ],
  latest: true,
  process({ action: { payload }, httpClient, cancelled$ }) {
    return httpClient.cancelable(payload, cancelled$)
      .then(({ data }) => sendOrderSuccess(data))
      .catch(({ error, data }) => sendOrderFailure(error, data));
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

const getDetails = state => getState(state).details;

const getEntries = state => getState(state).entries;

const getOrder = state => getState(state);


/*
 * EXPORTS
 */

export default reducer;

export const types = {
  CLEAR_ORDER,
  SEND_ORDER,
  SEND_ORDER_CANCEL,
  SEND_ORDER_FAILURE,
  SEND_ORDER_SUCCESS,
  UPDATE_DETAILS,
  UPDATE_ENTRIES,
};

export const actions = {
  sendOrder,
  sendOrderCancel,
  sendOrderFailure,
  sendOrderSuccess,
  updateDetails,
  updateEntries,
};

export const logic = {
  sendOrderLogic,
};

export const selectors = {
  getDetails,
  getEntries,
  getOrder,
  getState,
};
