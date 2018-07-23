import { createLogic } from 'redux-logic';
import _find from 'lodash/find';

export const name = 'sightEvents';
const prefix = `${name}/`;

const eventModel = {
  "description": "Fajne Zoo na wypasie.",
  "email": "zoo@example.com",
  "generalAdmission": true,
  "id": 1,
  "images": [],
  "lead": "Największe Zoo w wielkopolsce!",
  "location": {
    "city": "Poznań",
    "country": "Polska",
    "latitude": null,
    "longitude": null,
    "street": "Poznańska 1",
    "zipCode": "12-345"
  },
  "mainImage": {
    "fhd": "https://hpl.fream.pl/api/v1/market/example-dms/example-fhd.jpg",
    "fourK": "https://hpl.fream.pl/api/v1/market/example-dms/example-fourK.jpg",
    "hd": "https://hpl.fream.pl/api/v1/market/example-dms/example-hd.jpg",
    "original": "https://hpl.fream.pl/api/v1/market/example-dms/example-original.jpg",
    "qvga": "https://hpl.fream.pl/api/v1/market/example-dms/example-qvga.jpg",
    "sxga": "https://hpl.fream.pl/api/v1/market/example-dms/example-sxga.jpg",
    "vga": "https://hpl.fream.pl/api/v1/market/example-dms/example-vga.jpg",
    "xga": "https://hpl.fream.pl/api/v1/market/example-dms/example-xga.jpg"
  },
  // "minPrice": {
  //   "amount": 100,
  //   "currency": "PLN"
  // },
  "minPrice": 100,
  "name": "El Grande Zoo w Poznaniu",
  "phone": "123456789",
  "score": "4,0",
  "sightId": 1,
  "slug": "el-grande-zoo-w-poznaniu",
  "tickets": [],
  "website": "http://example.com"
};

const ticketModel = {
  "date": "2011-10-05T14:48:00.000Z",
  "dateType": "ENUM",
  "eventId": 1,
  "id": 1,
  "name": "Normalny",
  "predefinedDate": false,
  // "price": {
  //   "amount": 100,
  //   "currency": "PLN",
  // },
  "price": 100,
};

/*
 * TYPES
 */

const CLEAR_ITEM = `${prefix}CLEAR_ITEM`;
const FETCH_ITEM = `${prefix}FETCH_ITEM`;
const FETCH_ITEM_CANCEL = `${prefix}FETCH_ITEM_CANCEL`;
const FETCH_ITEM_FAILURE = `${prefix}FETCH_ITEM_FAILURE`;
const FETCH_ITEM_SUCCESS = `${prefix}FETCH_ITEM_SUCCESS`;
const FETCH_LIST = `${prefix}FETCH_LIST`;
const FETCH_LIST_CANCEL = `${prefix}FETCH_LIST_CANCEL`;
const FETCH_LIST_FAILURE = `${prefix}FETCH_LIST_FAILURE`;
const FETCH_LIST_SUCCESS = `${prefix}FETCH_LIST_SUCCESS`;

export const types = {
  CLEAR_ITEM,
  FETCH_ITEM,
  FETCH_ITEM_CANCEL,
  FETCH_ITEM_FAILURE,
  FETCH_ITEM_SUCCESS,
  FETCH_LIST,
  FETCH_LIST_CANCEL,
  FETCH_LIST_FAILURE,
  FETCH_LIST_SUCCESS,
};


/*
 * ACTIONS
 */

const clearItem = () => ({
  type: CLEAR_ITEM,
});

const fetchItem = id => ({
  type: FETCH_ITEM,
  payload: {
    url: `/sight-events/${id}`,
    method: 'get',
  },
});

const fetchItemCancel = () => ({
  type: FETCH_ITEM_CANCEL,
});

const fetchItemFailure = () => ({
  type: FETCH_ITEM_FAILURE,
});

const fetchItemSuccess = data => ({
  type: FETCH_ITEM_SUCCESS,
  data,
});

const fetchList = options => ({
  type: FETCH_LIST,
  payload: {
    url: '/sight-events',
    method: 'get',
    ...options,
  },
});

const fetchListCancel = () => ({
  type: FETCH_LIST_CANCEL,
});

const fetchListFailure = error => ({
  type: FETCH_LIST_CANCEL,
  error,
});

const fetchListSuccess = data => ({
  type: FETCH_LIST_SUCCESS,
  data,
});

export const actions = {
  clearItem,
  fetchItem,
  fetchItemCancel,
  fetchItemFailure,
  fetchItemSuccess,
  fetchList,
  fetchListCancel,
  fetchListFailure,
  fetchListSuccess,
};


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

const getError = state => getState(state).error;

const getSightEvent = state => getState(state).item;

const getSightEvents = state => getState(state).list;

const getSightEventById = (state, id) => {
  const list = getSightEvents(state);

  return _find(list, { id });
};

export const selectors = {
  getError,
  getSightEvent,
  getSightEventById,
  getSightEvents,
  getState,
};


/*
 * LOGIC
 */

const fetchSightEventItemLogic = createLogic({
  type: [
    FETCH_ITEM,
  ],
  cancelType: [
    FETCH_ITEM_CANCEL,
  ],
  latest: true,
  async process({ action: { payload }, httpClient, cancelled$ }, dispatch, done) {
    try {
      const { data, status } = await httpClient.cancellable(payload, cancelled$);

      if (status === 200 || status === 204) {
        dispatch(fetchItemSuccess(data));
      } else {
        fetchItemFailure();
      }
    } catch (e) {
      fetchItemFailure();
    }

    done();
  },
});

const fetchSightEventListLogic = createLogic({
  type: [
    FETCH_LIST,
  ],
  cancelType: [
    FETCH_LIST_CANCEL,
  ],
  latest: true,
  async process({ action: { payload }, httpClient, cancelled$ }, dispatch, done) {
    try {
      const { data, status } = await httpClient.cancellable(payload, cancelled$);

      if (status === 200) {
        dispatch(fetchListSuccess(data));
      } else {
        fetchListFailure();
      }
    } catch (e) {
      fetchListFailure();
    }

    done();
  },
});

export const logic = {
  fetchSightEventItemLogic,
  fetchSightEventListLogic,
};


/*
 * REDUCERS
 */

const initialState = {
  error: false,
  item: {},
  list: [],
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_ITEM_SUCCESS:
      return {
        ...state,
        error: false,
        item: action.data,
      };
    case FETCH_LIST_SUCCESS:
      return {
        ...state,
        error: false,
        list: action.data.items,
      };
    default:
      return state;
  }
}

export default reducer;
