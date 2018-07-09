import { createLogic } from 'redux-logic';
import {createResponseErrorFactory} from "../services/http-client";

export const name = 'user';
const prefix = `shared/${name}/`;


/*
 * TYPES
 */

const ERROR_UNAUTHORIZED = `${prefix}ERROR_UNAUTHORIZED`;
const FETCH_USER = `${prefix}FETCH_USER`;
const FETCH_USER_CANCEL = `${prefix}FETCH_USER_CANCEL`;
const FETCH_USER_FAILURE = `${prefix}FETCH_USER_FAILURE`;
const FETCH_USER_SUCCESS = `${prefix}FETCH_USER_SUCCESS`;
const LOGIN = `${prefix}LOGIN`;
const LOGIN_FAILURE = `${prefix}LOGIN_FAILURE`;
const LOGIN_SUCCESS = `${prefix}LOGIN_SUCCESS`;
const LOGOUT = `${prefix}LOGOUT`;
const LOGOUT_SUCCESS = `${prefix}LOGOUT_SUCCESS`;
const REFRESH_ACCESS_TOKEN = `${prefix}REFRESH_ACCESS_TOKEN`;
const REFRESH_ACCESS_TOKEN_SUCCESS = `${prefix}REFRESH_ACCESS_TOKEN_SUCCESS`;

export const types = {
  ERROR_UNAUTHORIZED,
  FETCH_USER,
  FETCH_USER_CANCEL,
  FETCH_USER_FAILURE,
  FETCH_USER_SUCCESS,
  LOGIN,
  LOGIN_FAILURE,
  LOGIN_SUCCESS,
  LOGOUT_SUCCESS,
  LOGOUT,
  REFRESH_ACCESS_TOKEN,
  REFRESH_ACCESS_TOKEN_SUCCESS,
};


/*
 * ACTIONS
 */

const errorUnauthorized = () => ({
  type: ERROR_UNAUTHORIZED,
});

const fetchUser = () => ({
  type: FETCH_USER,
  payload: {
    url: '/users/me',
    method: 'get',
  },
});

const fetchUserCancel = () => ({
  type: FETCH_USER_CANCEL,
});

const fetchUserFailure = () => ({
  type: FETCH_USER_FAILURE,
});

const fetchUserSuccess = data => ({
  type: FETCH_USER_SUCCESS,
  data,
});

const login = (data, options) => ({
  type: LOGIN,
  payload: {
    url: '/login',
    method: 'post',
    ...options,
    data,
  },
});

const loginFailure = data => ({
  type: LOGIN_FAILURE,
  data,
});

const loginSuccess = data => ({
  type: LOGIN_SUCCESS,
  data,
});

const logout = options => ({
  type: LOGOUT,
  payload: {
    url: '/logout',
    method: 'post',
    ...options,
  },
});

const logoutSuccess = () => ({
  type: LOGOUT_SUCCESS,
});

const refreshAccessToken = (options) => ({
  type: REFRESH_ACCESS_TOKEN,
  payload: {
    url: '/refresh',
    method: 'post',
    ...options,
  },
});

const refreshAccessTokenSuccess = data => ({
  type: REFRESH_ACCESS_TOKEN_SUCCESS,
  data,
});

export const actions = {
  errorUnauthorized,
  fetchUser,
  fetchUserCancel,
  fetchUserFailure,
  fetchUserSuccess,
  login,
  loginFailure,
  loginSuccess,
  logout,
  logoutSuccess,
  refreshAccessToken,
  refreshAccessTokenSuccess,
};


/*
 * SELECTORS
 */
const getState = state => state[name];

const getCredentials = state => getState(state).credentials;

const getError = state => getState(state).error;

const getUser = state => getState(state).user;

const isAuthenticated = state => getState(state).isAuthenticated;

export const selectors = {
  getCredentials,
  getError,
  getState,
  getUser,
  isAuthenticated,
};


/*
 * LOGIC
 */

const fetchUserLogic = createLogic({
  type: [
    FETCH_USER,
  ],
  cancelType: [
    FETCH_USER_CANCEL,
    LOGOUT,
  ],
  async process({ action: { payload }, httpClient, cancelled$ }) {
    const { data } = await httpClient.cancellable(payload, cancelled$);

    return fetchUserSuccess(data);
  },
});

const fetchUserOnLoginLogic = createLogic({
  type: [
    LOGIN_SUCCESS,
  ],
  cancelType: [
    FETCH_USER_CANCEL,
  ],
  async process() {

    return fetchUser();
  },
});

const loginLogic = createLogic({
  type: [
    LOGIN,
  ],
  async process({ action: { payload }, httpClient }, dispatch, done) {
    try {
      const { data, status } = await httpClient(payload);

      if (status === 200 || status === 204) {
        dispatch(loginSuccess(data));
      } else {
        dispatch(loginFailure());
      }
    } catch ({ response }) {
      const responseError = createResponseErrorFactory(response);

      dispatch(loginFailure(responseError));
    }

    done();
  },
});

const logoutLogic = createLogic({
  type: [
    LOGOUT,
  ],
  process({ action: { payload }, getState, httpClient }, dispatch, done) {
    const state = getState();
    const credentials = getCredentials(state);

    httpClient({
      ...payload,
      data: credentials,
    });

    dispatch(logoutSuccess());

    done();
  },
});

const unauthorizedLogic = createLogic({
  type: [
    ERROR_UNAUTHORIZED,
  ],
  process({ getState }, dispatch, done) {
    const state = getState();
    const isUserAuthenticated = isAuthenticated(state);

    // TODO: internal logout?
    // if user is not authenticated on the server it could return 401 error.
    // adding internal logout would ensure, that there's no user data left.
    if (isUserAuthenticated) {
      dispatch(logout());
    }

    done();
  },
});

export const logic = {
  fetchUserLogic,
  fetchUserOnLoginLogic,
  loginLogic,
  logoutLogic,
  unauthorizedLogic,
};


/*
 * REDUCERS
 */

const initialState = {
  credentials: null,
  error: null,
  isAuthenticated: false,
  user: null,
};

const reducer = (state = initialState, action) => {
  const actions = {
    [FETCH_USER_SUCCESS]: () => ({
      ...state,
      error: null,
      isAuthenticated: true,
      user: action.data,
    }),
    [LOGIN]: () => ({
      ...state,
      error: null,
    }),
    [LOGIN_FAILURE]: () => ({
      ...state,
      error: {
        ...action.data,
      },
    }),
    [LOGIN_SUCCESS]: () => ({
      ...state,
      credentials: {
        ...action.data,
      },
      error: null,
      isAuthenticated: true,
    }),
    [LOGOUT_SUCCESS]: () => ({
      ...state,
      credentials: null,
      error: null,
      isAuthenticated: false,
      user: null,
    }),
    [REFRESH_ACCESS_TOKEN_SUCCESS]: () => ({
      ...state,
      credentials: {
        ...action.data,
      },
      error: null,
    }),
  };

  return (actions[action.type] && actions[action.type]()) || state;
};

export default reducer;
