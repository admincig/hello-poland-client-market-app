import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';
import _find from 'lodash/find';

export const name = 'sights';
const prefix = `shared/${name}/`;
// store debounce time in a variable to keep fetchSearchLogic and clearSearchLogic in sync
const debounceTime = 500;
// use always the same empty array reference for shallow equality check
const emptyArray = [];

const sightModel = {
  "description": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis suscipit lectus diam, vitae maximus turpis dictum sodales. Sed sed ex sit amet lorem bibendum volutpat et blandit odio. Duis egestas sapien eu tortor vehicula, non finibus purus luctus. Sed dui odio, aliquam id quam vel, commodo viverra justo. Donec enim nisl, feugiat sit amet lacinia eu, ultricies sit amet arcu. Duis at porttitor sapien. Donec quis sem non nibh placerat mollis. Sed molestie, arcu in pulvinar tristique, massa massa eleifend purus, in placerat nisi odio sit amet felis. Aenean rutrum faucibus sem, eu consectetur mi sagittis non. Maecenas elementum libero erat, ut cursus odio sagittis gravida. Sed in pretium metus. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nullam lobortis rutrum diam eget consectetur.",
  "email": "zoo@example.com",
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
    "fhd": "/example-dms/example-fhd.jpg",
    "fourK": "/example-dms/example-fourK.jpg",
    "hd": "/example-dms/example-hd.jpg",
    "original": "/example-dms/example-original.jpg",
    "qvga": "/example-dms/example-qvga.jpg",
    "sxga": "/example-dms/example-sxga.jpg",
    "vga": "/example-dms/example-vga.jpg",
    "xga": "/example-dms/example-xga.jpg"
  },
  // "minPrice": {
  //   "amount": "PLN",
  //   "price": 100
  // },
  "minPrice": 100,
  "name": "El Grande Zoo w Poznaniu",
  "openingHours": [],
  "phone": "123456789",
  "score": "5,0",
  "sightEvents": [1],
  "slug": "el-grande-zoo-w-poznaniu",
  "website": "http://example.com",
};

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
    "fhd": "/example-dms/example-fhd.jpg",
    "fourK": "/example-dms/example-fourK.jpg",
    "hd": "/example-dms/example-hd.jpg",
    "original": "/example-dms/example-original.jpg",
    "qvga": "/example-dms/example-qvga.jpg",
    "sxga": "/example-dms/example-sxga.jpg",
    "vga": "/example-dms/example-vga.jpg",
    "xga": "/example-dms/example-xga.jpg"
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
  "tickets": [1],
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

const CLEAR_SEARCH_RESULTS = `${prefix}CLEAR_SEARCH_RESULTS`;
const CLEAR_ITEM = `${prefix}CLEAR_ITEM`;
const FETCH_ITEM = `${prefix}FETCH_ITEM`;
const FETCH_ITEM_CANCEL = `${prefix}FETCH_ITEM_CANCEL`;
const FETCH_ITEM_SUCCESS = `${prefix}FETCH_ITEM_SUCCESS`;
const FETCH_LIST = `${prefix}FETCH_LIST`;
const FETCH_LIST_CANCEL = `${prefix}FETCH_LIST_CANCEL`;
const FETCH_LIST_SUCCESS = `${prefix}FETCH_LIST_SUCCESS`;
const FETCH_SEARCH_RESULTS = `${prefix}FETCH_SEARCH_RESULTS`;
const FETCH_SEARCH_RESULTS_CANCEL = `${prefix}FETCH_SEARCH_RESULTS_CANCEL`;
const FETCH_SEARCH_RESULTS_SUCCESS = `${prefix}FETCH_SEARCH_RESULTS_SUCCESS`;

/*
 * ACTIONS
 */

const clearSearchResults = () => ({
  type: CLEAR_SEARCH_RESULTS,
});

const clearItem = () => ({
  type: CLEAR_ITEM,
});

const fetchItem = id => ({
  type: FETCH_ITEM,
  payload: {
    url: `/sights/${id}`,
    method: 'get',
  },
});

const fetchItemCancel = () => ({
  type: FETCH_ITEM_CANCEL,
});

const fetchItemSuccess = data => ({
  type: FETCH_ITEM_SUCCESS,
  data,
});

const fetchList = options => ({
  type: FETCH_LIST,
  payload: {
    url: '/sights',
    method: 'get',
    ...options,
  },
});

const fetchListCancel = () => ({
  type: FETCH_LIST_CANCEL,
});

const fetchListSuccess = data => ({
  type: FETCH_LIST_SUCCESS,
  data,
});

const fetchSearchResults = options => ({
  type: FETCH_SEARCH_RESULTS,
  payload: {
    url: '/sights/search',
    method: 'post',
    data: {
      ...options,
    },
  },
});

const fetchSearchResultsCancel = () => ({
  type: FETCH_SEARCH_RESULTS_CANCEL,
});

const fetchSearchResultsSuccess = data => ({
  type:FETCH_SEARCH_RESULTS_SUCCESS,
  data,
});

/*
 * REDUCERS
 */

const initialState = {
  // list: emptyArray,
  list: [
    { ...sightModel },
    { ...sightModel },
    { ...sightModel },
  ],
  item: {
    ...sightModel,
  },
  events: [
    eventModel,
  ],
  tickets: [
    ticketModel,
  ],
};

function reducer(state = initialState, action) {
  const actions = {
    [CLEAR_SEARCH_RESULTS]: () => ({
      ...state,
      list: emptyArray,
    }),
    [CLEAR_ITEM]: () => ({
      ...state,
      item: {},
    }),
    [FETCH_ITEM_SUCCESS]: () => ({
      ...state,
      item: action.data,
    }),
    [FETCH_LIST_SUCCESS]: () => ({
      ...state,
      list: action.data.items,
    }),
    [FETCH_SEARCH_RESULTS_SUCCESS]: () => ({
      ...state,
      list: action.data.items,
    })
  };

  return (actions[action.type] && actions[action.type]()) || state;
}

/*
 * LOGIC
 */

const clearSearchResultsLogic = createLogic({
  type: CLEAR_SEARCH_RESULTS,
  latest: true,
  debounce: debounceTime,
  process() {
    return fetchList();
  },
});

const fetchItemLogic = createLogic({
  type: FETCH_ITEM,
  cancelType: [FETCH_ITEM_CANCEL],
  latest: true,
  async process({ action: { payload }, httpClient, cancelled$ }) {
    const { data } = await httpClient.cancellable(payload, cancelled$);

    return fetchItemSuccess(data);
  },
});

const fetchListLogic = createLogic({
  type: FETCH_LIST,
  cancelType: [FETCH_LIST_CANCEL],
  latest: true,
  async process({ action: { payload }, httpClient, cancelled$ }) {
    const { data } = await httpClient.cancellable(payload, cancelled$);

    return fetchListSuccess(data);
  },
});

const fetchSearchResultsLogic = createLogic({
  type: FETCH_SEARCH_RESULTS,
  cancelType: [FETCH_SEARCH_RESULTS_CANCEL],
  latest: true,
  async process({ action: { payload }, httpClient, cancelled$ }) {
    const { data } = await httpClient.cancellable(payload, cancelled$);

     return fetchSearchResultsSuccess(data);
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

const getSight = state => getState(state).item;

const getSightById = (state, id) => {
  const list = getSights(state);

  return _find(list, {id});
};

const getSights = state => getState(state).list;

const getEvents = state => getState(state).events;

const getTickets = state => getState(state).tickets;

/*
 * EXPORTS
 */

export default reducer;

export const types = {
  CLEAR_SEARCH_RESULTS,
  CLEAR_ITEM,
  FETCH_ITEM,
  FETCH_ITEM_CANCEL,
  FETCH_ITEM_SUCCESS,
  FETCH_LIST,
  FETCH_LIST_CANCEL,
  FETCH_LIST_SUCCESS,
  FETCH_SEARCH_RESULTS,
  FETCH_SEARCH_RESULTS_CANCEL,
  FETCH_SEARCH_RESULTS_SUCCESS,
};

export const actions = {
  clearSearchResults,
  clearItem,
  fetchItem,
  fetchItemCancel,
  fetchItemSuccess,
  fetchList,
  fetchListCancel,
  fetchListSuccess,
  fetchSearchResults,
  fetchSearchResultsCancel,
  fetchSearchResultsSuccess,
};

export const logic = {
  clearSearchResultsLogic,
  fetchItemLogic,
  fetchListLogic,
  fetchSearchResultsLogic,
};

export const selectors = {
  getEvents,
  getSight,
  getSightById,
  getSights,
  getState,
  getTickets,
};
