import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';
import _find from 'lodash/find';


export const name = 'facilities';
const prefix = `${name}/`;

/*
 * TYPES
 */

const FETCH_ITEM = `${prefix}FETCH_ITEM`;
const FETCH_ITEM_SUCCESS = `${prefix}FETCH_ITEM_SUCCESS`;
const FETCH_ITEM_CANCEL = `${prefix}FETCH_ITEM_CANCEL`;
const FETCH_LIST = `${prefix}FETCH_LIST`;
const FETCH_LIST_SUCCESS = `${prefix}FETCH_LIST_SUCCESS`;
const FETCH_LIST_CANCEL = `${prefix}FETCH_LIST_CANCEL`;

/*
 * ACTIONS
 */

const fetchItemSuccess = data => ({
  type: FETCH_ITEM_SUCCESS,
  data,
});

const fetchItem = id => ({
  type: FETCH_ITEM,
  payload: {
    url: `/facilities/${id}`,
    method: 'get',
  },
});

const fetchItemCancel = () => ({
  type: FETCH_ITEM_CANCEL,
});

const fetchListSuccess = data => ({
  type: FETCH_LIST_SUCCESS,
  data,
});

const fetchList = options => ({
  type: FETCH_LIST,
  payload: {
    url: '/facilities',
    method: 'get',
    ...options,
  },
});

const fetchListCancel = () => ({
  type: FETCH_LIST_CANCEL,
});

/*
 * REDUCERS
 */

const initialState = {
  list: [],
  selectedId: '',
};

function reducer(state = initialState, action) {
  const actions = {
    [FETCH_LIST_SUCCESS]: () => ({
      ...state,
      list: [
        ...state.list,
        ...action.data.items,
      ]
    }),
  };

  return (actions[action.type] && actions[action.type]()) || state;
}

/*
 * LOGIC
 */

const fetchItemLogic = createLogic({
  type: FETCH_ITEM,
  cancelType: [FETCH_ITEM_CANCEL],
  latest: true,
  process({ action: { payload }, httpClient, cancelled$ }) {
    return httpClient.cancellable(payload, cancelled$)
      .then(({ data }) => fetchItemSuccess(data));
  },
});

const fetchListLogic = createLogic({
  type: FETCH_LIST,
  cancelType: [FETCH_LIST_CANCEL],
  latest: true,
  process({ action: { payload }, httpClient, cancelled$ }) {
    return httpClient.cancellable(payload, cancelled$)
      .then(({ data }) => fetchListSuccess(data));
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

const getFacilityById = (state, id) => {
  const list = getFacilityList(state);

  return _find(list, {id});
};

const getFacilityList = state => getState(state).list;

/*
 * EXPORTS
 */

export default reducer;

export const types = {
  FETCH_ITEM,
  FETCH_ITEM_CANCEL,
  FETCH_ITEM_SUCCESS,
  FETCH_LIST,
  FETCH_LIST_CANCEL,
  FETCH_LIST_SUCCESS,
};

export const actions = {
  fetchItem,
  fetchItemCancel,
  fetchItemSuccess,
  fetchList,
  fetchListCancel,
  fetchListSuccess,
};

export const logic = {
  fetchItemLogic,
  fetchListLogic,
};

export const selectors = {
  getFacilityById,
  getFacilityList,
  getState,
};
