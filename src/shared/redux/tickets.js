import { createLogic } from 'redux-logic';
import { createSelector } from 'reselect';
import { types as userTypes } from './user';

export const name = 'tickets';
const prefix = `shared/${name}/`;


/*
 * TYPES
 */

const DELETE_TICKET = `${prefix}DELETE_TICKET`;
const DELETE_TICKET_CANCEL = `${prefix}DELETE_TICKET_CANCEL`;
const DELETE_TICKET_FAILURE = `${prefix}DELETE_TICKET_FAILURE`;
const DELETE_TICKET_SUCCESS = `${prefix}DELETE_TICKET_SUCCESS`;
const FETCH_TICKETS = `${prefix}FETCH_TICKETS`;
const FETCH_TICKETS_CANCEL = `${prefix}FETCH_TICKETS_CANCEL`;
const FETCH_TICKETS_FAILURE = `${prefix}FETCH_TICKETS_FAILURE`;
const FETCH_TICKETS_SUCCESS = `${prefix}FETCH_TICKETS_SUCCESS`;

export const types = {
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

const getState = state => state[name];

const getTicketByEntryId = (state, entryId) => {
  const tickets = getTickets(state);

  return {};
};

const getTickets = state => getState(state).tickets;

const getTicketsAsList = state => {
  return [];
};

const getTicketsByDate = (state, date) => {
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
      .then((axios) => { console.log(axios); fetchTicketsSuccess(axios.data)})
      .catch(({ response: { data, status }}) => fetchTicketsFailure(data, status));
  },
});

export const logic = {
  deleteTicketEntriesLogic,
  fetchTicketsLogic,
};


/*
 * REDUCERS
 */

const initialState = {
  tickets: [],
};

const reducer = (state = initialState, action) => {
  const actions = {
    [FETCH_TICKETS_SUCCESS]: () => ({
      ...state,
      tickets: action.data,
    }),
  };

  return (actions[action.type] && actions[action.type]()) || state;
};

export default reducer;
