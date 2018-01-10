import { createLogic } from 'redux-logic';

export const name = 'unauthorized';

/*
 * TYPES
 */

const prefix = 'unauthorized/';

const FETCH_UNAUTHORIZED = `${prefix}FETCH_UNAUTHORIZED`;
const FETCH_UNAUTHORIZED_SUCCESS = `${prefix}FETCH_UNAUTHORIZED_SUCCESS`;
const FETCH_UNAUTHORIZED_CANCEL = `${prefix}FETCH_UNAUTHORIZED_CANCEL`;

/*
 * ACTIONS
 */

const fetchUnauthorizedSuccess = data => ({
  type: FETCH_UNAUTHORIZED_SUCCESS,
  data,
});

const fetchUnauthorized = options => ({
  type: FETCH_UNAUTHORIZED,
  payload: {
    url: 'traffic/config/401',
    method: 'get',
    ...options,
  },
});

const fetchUnauthorizedCancel = () => ({
  type: FETCH_UNAUTHORIZED_CANCEL,
});

/*
 * REDUCER
 */

const initialState = {};

const reducer = (state = initialState, action) => {
  const actions = {
    [FETCH_UNAUTHORIZED_SUCCESS]: () => ({
      ...action.data,
    }),
  };

  return (actions[action.type] && actions[action.type]()) || state;
};

/*
 * LOGIC
 */

const fetchUnauthorizedLogic = createLogic({
  type: FETCH_UNAUTHORIZED,
  cancelType: [FETCH_UNAUTHORIZED_CANCEL],
  latest: true,
  process({ action: { payload }, httpClient, cancelled$ }) {
    return httpClient.cancellable(payload, cancelled$)
      .then(({ data }) => fetchUnauthorizedSuccess(data));
  },
});

/*
 * SELECTORS
 */

const getUnauthorized = state => state;

/*
 * EXPORTS
 */

export default reducer;

export const actions = {
  fetchUnauthorized,
  fetchUnauthorizedSuccess,
  fetchUnauthorizedCancel,
};

export const types = {
  FETCH_UNAUTHORIZED,
  FETCH_UNAUTHORIZED_SUCCESS,
  FETCH_UNAUTHORIZED_CANCEL,
};

export const logic = {
  fetchUnauthorizedLogic,
};

export const selectors = {
  getUnauthorized,
};
