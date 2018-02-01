import { createLogic } from 'redux-logic';

export const name = 'user';
const prefix = `shared/${name}/`;

/*
 * TYPES
 */

const FETCH_USER = `${prefix}FETCH_USER`;
const FETCH_USER_CANCEL = `${prefix}FETCH_USER_CANCEL`;
const FETCH_USER_FAILURE = `${prefix}FETCH_USER_FAILURE`;
const FETCH_USER_SUCCESS = `${prefix}FETCH_USER_SUCCESS`;
const LOGIN = `${prefix}LOGIN`;
const LOGIN_SUCCESS = `${prefix}LOGIN_SUCCESS`;
const LOGOUT = `${prefix}LOGOUT`;
const LOGOUT_SUCCESS = `${prefix}LOGOUT_SUCCESS`;


/*
 * ACTIONS
 */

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
    url: '/login/socialMedia',
    method: 'post',
    ...options,
    data,
  },
});

const loginSuccess = data => ({
  type: LOGIN_SUCCESS,
  data,
});

const logout = options => ({
  type: LOGOUT,
  payload: {
    url: '/logout',
    method: 'get',
    ...options,
  },
});

const logoutSuccess = () => ({
  type: LOGOUT_SUCCESS,
});


/*
 * REDUCERS
 */

const initialState = {
  isAuthenticated: false,
  user: null,
};

const reducer = (state = initialState, action) => {
  const actions = {
    [FETCH_USER_SUCCESS]: () => ({
      ...state,
      user: action.data,
      isAuthenticated: true,
    }),
    [LOGIN_SUCCESS]: () => ({
      ...state,
      isAuthenticated: true,
    }),
    [LOGOUT_SUCCESS]: () => ({
      ...state,
      isAuthenticated: false,
      user: null,
    }),
  };

  return (actions[action.type] && actions[action.type]()) || state;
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

const fetchUserOnLogoutLogic = createLogic({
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
  async process({ action: { payload }, httpClient }) {
    const { status } = await httpClient(payload);

    if (status === 200 || status === 204) {
      return loginSuccess();
    }

    return null;
  },
});

const logoutLogic = createLogic({
  type: [
    LOGOUT,
  ],
  async process({ action: { payload }, httpClient }) {
    const { status } = await httpClient(payload);

    if (status === 200 || status === 204) {
      return logoutSuccess();
    }

    return null;
  },
});


/*
 * SELECTORS
 */
const getState = state => state[name];

const getUser = state => getState(state).user;

const isAuthenticated = state => getState(state).isAuthenticated;


/*
 * EXPORTS
 */

export default reducer;

export const types = {
  FETCH_USER,
  FETCH_USER_CANCEL,
  FETCH_USER_FAILURE,
  FETCH_USER_SUCCESS,
  LOGIN,
  LOGIN_SUCCESS,
  LOGOUT_SUCCESS,
  LOGOUT,
};

export const actions = {
  fetchUser,
  fetchUserCancel,
  fetchUserFailure,
  fetchUserSuccess,
  login,
  loginSuccess,
  logout,
  logoutSuccess,
};

export const logic = {
  fetchUserLogic,
  fetchUserOnLogoutLogic,
  loginLogic,
  logoutLogic,
};

export const selectors = {
  getState,
  getUser,
  isAuthenticated,
};
