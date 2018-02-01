import { createLogic } from 'redux-logic';

export const name = 'user';
const prefix = `shared/${name}/`;

/*
 * TYPES
 */

const LOGIN = `${prefix}LOGIN`;
const LOGIN_SUCCESS = `${prefix}LOGIN_SUCCESS`;
const LOGOUT = `${prefix}LOGOUT`;
const LOGOUT_SUCCESS = `${prefix}LOGOUT_SUCCESS`;

/*
 * ACTIONS
 */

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
  if (action.type === LOGIN_SUCCESS) {
    console.log(LOGIN_SUCCESS, action);
  }

  const actions = {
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

const loginLogic = createLogic({
  type: LOGIN,
  process({ action: { payload }, httpClient }) {
    return httpClient(payload).then(({ data, status }) => {
      console.log('loginLogic',data);
      if (status === 200 || status === 204) {
        return loginSuccess();
      }
      return null;
    });
  },
});

const logoutLogic = createLogic({
  type: LOGOUT,
  process({ action: { payload }, httpClient }) {
    return httpClient(payload).then(({ status }) => {
      if (status === 200 || status === 204) {
        return logoutSuccess();
      }
      return null;
    });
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
  LOGIN,
  LOGIN_SUCCESS,
  LOGOUT_SUCCESS,
  LOGOUT,
};

export const actions = {
  login,
  loginSuccess,
  logout,
  logoutSuccess,
};

export const logic = {
  loginLogic,
  logoutLogic,
};

export const selectors = {
  getState,
  getUser,
  isAuthenticated,
};
