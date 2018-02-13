import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';
import { types as userTypes } from './user';
import ticketsCommons from './commons/tickets.commons';

export const name = 'tickets';
const prefix = `shared/${name}/`;

const ticketsMock = [
  {
    "id":1,
    "date":"2018-01-30T01:00:00+01:00",
    "entries":[
      {
        "id":1,
        "name":"Normalny",
        "quantity":5,
      },
      {
        "id":2,
        "name":"Ulgowy",
        "quantity":1,
      }
    ],
    "sight": {
      "id":1,
      "city":"Wrocław",
      "name":"Kolejkowo",
    }
  },
  {
    "id":2,
    "date":"2018-02-02T01:00:00+01:00",
    "entries":[
      {
        "id":1,
        "name":"Normalny",
        "quantity":5,
      },
      {
        "id":2,
        "name":"Ulgowy",
        "quantity":1,
      }
    ],
    "sight": {
      "id":1,
      "city":"Wrocław",
      "name":"Kolejkowo",
    }
  },
  {
    "id":3,
    "date":"2018-02-02T01:00:00+01:00",
    "entries":[
      {
        "id":1,
        "name":"Normalny",
        "quantity":5,
      },
      {
        "id":2,
        "name":"Ulgowy",
        "quantity":1,
      }
    ],
    "sight": {
      "id":1,
      "city":"Wrocław",
      "name":"ZOO Wrocław",
    }
  },
];


/*
 * TYPES
 */

const CLEAR_TICKETS = `${prefix}CLEAR_TICKETS`
const DELETE_TICKET = `${prefix}DELETE_TICKET`;
const DELETE_TICKET_CANCEL = `${prefix}DELETE_TICKET_CANCEL`;
const DELETE_TICKET_FAILURE = `${prefix}DELETE_TICKET_FAILURE`;
const DELETE_TICKET_SUCCESS = `${prefix}DELETE_TICKET_SUCCESS`;
const FETCH_TICKETS = `${prefix}FETCH_TICKETS`;
const FETCH_TICKETS_CANCEL = `${prefix}FETCH_TICKETS_CANCEL`;
const FETCH_TICKETS_FAILURE = `${prefix}FETCH_TICKETS_FAILURE`;
const FETCH_TICKETS_SUCCESS = `${prefix}FETCH_TICKETS_SUCCESS`;

export const types = {
  CLEAR_TICKETS,
  DELETE_TICKET,
  DELETE_TICKET_CANCEL,
  DELETE_TICKET_FAILURE,
  DELETE_TICKET_SUCCESS,
  FETCH_TICKETS,
  FETCH_TICKETS_FAILURE,
  FETCH_TICKETS_SUCCESS,
};


/*
 * ACTIONS
 */

const clearTickets = () => ({
  type: CLEAR_TICKETS,
});

const deleteTicket = data => ({
  type: DELETE_TICKET,
  payload: {
    url: '/tickets',
    method: 'delete',
  },
  data,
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
});

const fetchTickets = () => ({
  type: FETCH_TICKETS,
  payload: {
    url: '/tickets',
    method: 'get',
  },
});

const fetchTicketsCancel = () => ({
  type: FETCH_TICKETS_CANCEL,
});

const fetchTicketsFailure = (data, status) => ({
  type: FETCH_TICKETS_FAILURE,
  data,
  status,
});

const fetchTicketsSuccess = data => ({
  type: FETCH_TICKETS_SUCCESS,
  data,
});

export const actions = {
  clearTickets,
  deleteTicket,
  deleteTicketCancel,
  deleteTicketFailure,
  deleteTicketSuccess,
  fetchTickets,
  fetchTicketsFailure,
  fetchTicketsSuccess,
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

const getTicketByEntryId = (state, entryId) => {
  const tickets = getTickets(state);

  return {};
};

const getTickets = state => getState(state).tickets;

const getTicketsAsList = state => {
  const tickets = getTickets(state);

  return ticketsCommons.getTicketsAsList(tickets);
};

const getTicketsByDate = (state, date) => {
  const tickets = getTickets(state);

  return {};
};

export const selectors = {
  getState,
  getTicketByEntryId,
  getTickets,
  getTicketsAsList,
  getTicketsByDate,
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

const deleteTicketEntriesLogic = createLogic({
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

const fetchTicketsLogic = createLogic({
  type: [
    FETCH_TICKETS,
    DELETE_TICKET_SUCCESS,
  ],
  cancelType: [
    FETCH_TICKETS_CANCEL,
    userTypes.LOGOUT,
  ],
  latest: true,
  process({ action: { payload }, httpClient, cancelled$ }) {
    return httpClient.cancellable(payload, cancelled$)
      .then(({ data }) => fetchTicketsSuccess(data))
      .catch(({ response: { data, status }}) => fetchTicketsFailure(data, status));
  },
});

export const logic = {
  clearTicketsLogic,
  deleteTicketEntriesLogic,
  fetchTicketsLogic,
};


/*
 * REDUCERS
 */

const initialState = {
  ticket: {},
  // ticket: ticketMock,
  tickets: [],
  // tickets: ticketsMock,
};

const reducer = (state = initialState, action) => {
  const actions = {
    [CLEAR_TICKETS]: () => ({
      ...initialState,
    }),
    [FETCH_TICKETS_SUCCESS]: () => ({
      ...state,
      tickets: action.data,
    }),
  };

  return (actions[action.type] && actions[action.type]()) || state;
};

export default reducer;
