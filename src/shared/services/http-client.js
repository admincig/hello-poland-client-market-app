import axios from 'axios';
import cloneDeep from 'lodash/cloneDeep';
import {
  actions as userActions,
  selectors as userSelectors,
} from '../redux/user';

/*
 * UTILITIES
 */

export const createCancellableRequest = httpClient => (options, cancelled$) => {
  if (!cancelled$) {
    // eslint-disable-next-line no-console
    console.error('[HTTPClient] Missing cancelled$ argument.');
  }

  const source = httpClient.CancelToken.source(); // axios.CancelToken

  cancelled$.subscribe(() => {
    source.cancel();
  });

  return httpClient({
    cancelToken: source.token,
    ...options,
  });
};

/**
 * Response error factory
 *
 * @class ResponseError
 * @param {Object} data - response body
 * @param {number} status - HTTP status
 * @return {{ code: number|null, message: string|null, status: number|null }}
 */
export const createResponseErrorFactory = ({ data = {}, status = null } = {}) => ({
  code: data.code || null,
  exception: data.exception || null,
  message: data.message || null,
  status,
});


/*
 * INTERCEPTORS
 */

/**
 * Standard error interceptor.
 *
 * @param {Object} error - axios config schema
 * @return {Promise<Error>}
 */
function errorInterceptor(error) {
  return Promise.reject(error);
}

/**
 * Handles unauthorized responses.
 *
 * @param {Object} error - axios config schema
 * @param {Object} store - redux store
 * @return {Promise<Error> || Object}
 */
async function JWTHTTPUnauthorizedInterceptor(error, store) {
  const { config, response: { status } } = error;

  if (status !== 401) {
    return errorInterceptor(error);
  }

  const { getState } = store;
  const state = getState();
  const credentials = userSelectors.getCredentials(state);

  if (!credentials) {
    return errorInterceptor(error);
  }

  const { dispatch } = store;
  const { accessToken, refreshToken } = credentials;
  const { payload } = userActions.refreshAccessToken({
    data: {
      accessToken,
      refreshToken,
    },
    headers: {
      authorization: `Bearer ${refreshToken}`,
    },
  });

  try {
    const ax = axios.create();
    const { data } = await ax(payload);
    const { accessToken, refreshToken } = data;

    dispatch(userActions.refreshAccessTokenSuccess({ accessToken, refreshToken }));
  } catch (error) {
    dispatch(userActions.errorUnauthorized());

    return errorLogInterceptor(`[HTTPClient] - ${status} - Session expired.`)(error);
  }

  return axios(config);
}

/**
 * Adds JWT Authorization header
 *
 * @param config - axios config schema
 * @param store - redux store
 * @return {Object} - updated axios config schema
 */
function JWTInterceptor(config, store) {
  const { url } = config;
  const { getState } = store;

  const state = getState();
  const credentials = userSelectors.getCredentials(state);

  if (!credentials) {
    return config;
  }

  const { accessToken, refreshToken } = credentials;
  const token = url === '/auth/refresh' ? refreshToken : accessToken;

  return {
    ...cloneDeep(config),
    headers: {
      authorization: `Bearer ${token}`,
    },
  };
}

/**
 * Logs request details to console.
 *
 * @param config - axios config schema
 * @return {Object} - axios config schema
 */
function requestLogInterceptor(config) {
  const { baseURL, url } = config;

  console.log(`[Request] - ${baseURL + url}`, config);

  return config;
}

/**
 * Logs response details to console.
 *
 * @param response - axios config schema
 * @return {Object} - axios config schema
 */
function responseLogInterceptor(response) {
  const { config: { url } } = response;

  console.log(`[Response] - ${url}`, response);

  return response;
}

/**
 * Logs axios error details to console.
 *
 * @param label - error label
 * @return {Promise<Error>} - axios error
 */
function errorLogInterceptor(label) {
  return (error) => {

    console.log(`${label}`, error);

    return errorInterceptor(error);
  };
}

/*
 * CONSTRUCTOR
 */

export default function createHttpClient(store, config = {}) {
  if (__DEV__) {
    // console logger interceptors
    axios.interceptors.request.use(requestLogInterceptor, errorLogInterceptor('[Request]'));
    axios.interceptors.response.use(responseLogInterceptor, errorLogInterceptor('[Response]'));
  }

  axios.interceptors.request.use(
    (config) => JWTInterceptor(config, store),
    errorInterceptor,
  );

  axios.interceptors.response.use(
    (response) => response,
    async (error) => await JWTHTTPUnauthorizedInterceptor(error, store),
  );

  Object.keys(config).forEach((key) => {
    axios.defaults[key] = config[key];
  });

  // cancellable is our custom method and is not part of axios API
  axios.cancellable = createCancellableRequest(axios);

  return axios;
}
