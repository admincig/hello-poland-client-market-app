import { createLogic } from 'redux-logic';

export const name = 'auth';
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

const login = options => ({
  type: LOGIN,
  payload: {
    url: '/login/socialMedia',
    method: 'post',
    ...options,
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
  isAuthorized: false,
};

const reducer = (state = initialState, action) => {
  const actions = {
    [LOGIN_SUCCESS]: () => {
      console.log('LOGIN_SUCCESS',action.data);
      return {
        ...state,
        isAuthorized: true,
      };
    },
    [LOGOUT_SUCCESS]: () => ({
      ...state,
      isAuthorized: false,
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
    return httpClient(payload).then(({ status }) => {
      if (status === 200) {
        return loginSuccess();
      }
      return undefined;
    });
  },
});

const logoutLogic = createLogic({
  type: LOGOUT,
  process({ action: { payload }, httpClient }) {
    return httpClient(payload).then(({ status }) => {
      if (status === 200) {
        return logoutSuccess();
      }
      return undefined;
    });
  },
});

/*
 * SELECTORS
 */
const getState = state => state[name];

const isAuthorized = state => getState(state).isAuthorized;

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
  isAuthorized,
};
