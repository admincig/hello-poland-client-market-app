import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';
import { types as userTypes } from './user';

export const name = 'tickets';
const prefix = `shared/${name}/`;

const mock = [{"id":4,"sight":{"id":1,"name":"Kolejkowo","location":{"latitude":51.108208,"longitude":17.019586,"street":"pl. Orląt Lwowskich 20B","zipCode":"53-605","city":"Wrocław","country":"Polska"}},"date":"2018-02-17T07:51:22.000+01:00","entries":[{"name":"Normalny","quantity":1}]},{"id":2,"sight":{"id":4,"name":"Śladami Eberharda Mocka (cz. III) – życie w dawnym Breslau 23.02.18","location":null},"date":"2018-02-23T00:00:00.000+01:00","entries":[{"name":"Normalny","quantity":3}]},{"id":3,"sight":{"id":5,"name":"Zakochany Wrocław - wycieczka z motywem miłosnym 24.02.18","location":null},"date":"2018-02-24T00:00:00.000+01:00","entries":[{"name":"Normalny","quantity":1}]}]

/*
 * TYPES
 */

const CLEAR_ITEM = `${prefix}CLEAR_ITEM`;
const CLEAR_TICKETS = `${prefix}CLEAR_TICKETS`;
const DELETE_TICKET = `${prefix}DELETE_TICKET`;
const DELETE_TICKET_CANCEL = `${prefix}DELETE_TICKET_CANCEL`;
const DELETE_TICKET_FAILURE = `${prefix}DELETE_TICKET_FAILURE`;
const DELETE_TICKET_SUCCESS = `${prefix}DELETE_TICKET_SUCCESS`;
const FETCH_ITEM = `${prefix}FETCH_ITEM`;
const FETCH_ITEM_CANCEL = `${prefix}FETCH_ITEM_CANCEL`;
const FETCH_ITEM_FAILURE = `${prefix}FETCH_ITEM_FAILURE`;
const FETCH_ITEM_SUCCESS = `${prefix}FETCH_ITEM_SUCCESS`;
const FETCH_LIST = `${prefix}FETCH_LIST`;
const FETCH_LIST_CANCEL = `${prefix}FETCH_LIST_CANCEL`;
const FETCH_LIST_FAILURE = `${prefix}FETCH_LIST_FAILURE`;
const FETCH_LIST_SUCCESS = `${prefix}FETCH_LIST_SUCCESS`;

export const types = {
  CLEAR_TICKETS,
  DELETE_TICKET,
  DELETE_TICKET_CANCEL,
  DELETE_TICKET_FAILURE,
  DELETE_TICKET_SUCCESS,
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

const clearTicketItem = () => ({
  type: CLEAR_ITEM,
});

const clearTickets = () => ({
  type: CLEAR_TICKETS,
});

const deleteTicket = (ticketId) => ({
  type: DELETE_TICKET,
  payload: {
    url: `/tickets/${ticketId}`,
    method: 'delete',
  },
});

const deleteTicketCancel = () => ({
  type: DELETE_TICKET_CANCEL,
});

const deleteTicketFailure = (data, status) => ({
  type: DELETE_TICKET_FAILURE,
  data,
  status,
});

const deleteTicketSuccess = () => ({
  type: DELETE_TICKET_SUCCESS,
  payload: {
    url: '/tickets',
    method: 'get',
  },
});

const fetchTicketItem = (id) => ({
  type: FETCH_ITEM,
  payload: {
    url: `/tickets/${id}`,
    method: 'get',
  },
});

const fetchTicketItemCancel = () => ({
  type: FETCH_ITEM_CANCEL,
});

const fetchTicketItemFailure = (data, status) => ({
  type: FETCH_ITEM_FAILURE,
  data,
  status,
});

const fetchTicketItemSuccess = data => ({
  type: FETCH_ITEM_SUCCESS,
  data,
});

const fetchTicketsList = () => ({
  type: FETCH_LIST,
  payload: {
    url: '/tickets',
    method: 'get',
  },
});

const fetchTicketsListCancel = () => ({
  type: FETCH_LIST_CANCEL,
});

const fetchTicketsListFailure = (data, status) => ({
  type: FETCH_LIST_FAILURE,
  data,
  status,
});

const fetchTicketsListSuccess = data => ({
  type: FETCH_LIST_SUCCESS,
  data,
});

export const actions = {
  clearTicketItem,
  clearTickets,
  deleteTicket,
  deleteTicketCancel,
  deleteTicketFailure,
  deleteTicketSuccess,
  fetchTicketItem,
  fetchTicketItemCancel,
  fetchTicketItemFailure,
  fetchTicketItemSuccess,
  fetchTicketsList,
  fetchTicketsListCancel,
  fetchTicketsListFailure,
  fetchTicketsListSuccess,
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

const getTicket = state => getState(state).ticket;

const getTickets = state => getState(state).tickets;

export const selectors = {
  getState,
  getTicket,
  getTickets,
};


/*
 * LOGIC
 */

const clearTicketsLogic = createLogic({
  type: [
    userTypes.LOGOUT_SUCCESS,
  ],
  process() {
    return clearTickets();
  },
});

const deleteTicketLogic = createLogic({
  type: [
    DELETE_TICKET,
  ],
  cancelType: [
    DELETE_TICKET_CANCEL,
  ],
  latest: true,
  async process({ action: { payload }, httpClient, cancelled$ }) {
    try {
      await httpClient.cancellable(payload, cancelled$);

      return deleteTicketSuccess();
    } catch(error) {
      return deleteTicketFailure(error);
    }
  },
});

const fetchTicketsItemLogic = createLogic({
  type: [
    FETCH_ITEM,
  ],
  cancelType: [
    FETCH_ITEM_CANCEL,
    userTypes.LOGOUT_SUCCESS,
  ],
  latest: true,
  process({ action: { payload }, httpClient, cancelled$ }) {
    return httpClient.cancellable(payload, cancelled$)
      .then(({ data }) => fetchTicketItemSuccess(data))
      .catch(({ response: { data, status }}) => fetchTicketItemFailure(data, status));
  },
});

const fetchTicketsListLogic = createLogic({
  type: [
    FETCH_LIST,
    DELETE_TICKET_SUCCESS,
  ],
  cancelType: [
    FETCH_LIST_CANCEL,
    userTypes.LOGOUT_SUCCESS,
  ],
  latest: true,
  process({ action: { payload }, httpClient, cancelled$ }) {
    debugger;
    return httpClient.cancellable(payload, cancelled$)
      .then(({ data }) => {
        console.log(JSON.stringify(data));
        fetchTicketsListSuccess(data);
      })
      .catch(({ response: { data, status }}) => fetchTicketsListFailure(data, status));
  },
});

export const logic = {
  clearTicketsLogic,
  deleteTicketLogic,
  fetchTicketsItemLogic,
  fetchTicketsListLogic,
};


/*
 * REDUCERS
 */

const initialState = {
  ticket: {},
  // tickets: [],
  tickets: mock,
};

const reducer = (state = initialState, action) => {
  const actions = {
    [CLEAR_ITEM]: () => ({
      ...state,
      ticket: {},
    }),
    [CLEAR_TICKETS]: () => ({
      ...initialState,
    }),
    [FETCH_ITEM_SUCCESS]: () => ({
      ...state,
      ticket: action.data,
    }),
    [FETCH_LIST_SUCCESS]: () => ({
      ...state,
      // tickets: action.data,
    }),
  };

  return (actions[action.type] && actions[action.type]()) || state;
};

export default reducer;
