import axios from 'axios';
import { actions } from '../redux/user';

export const createCancellableRequest = httpClient => (options, cancelled$) => {
  if (!cancelled$) {
    // eslint-disable-next-line no-console
    console.error('Missing cancelled$ argument');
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

export default function createHttpClient(store, config = {}) {
  if (__DEV__) {
    axios.interceptors.request.use(
      config => {
        console.log(config);
        return config;
      },
      error => Promise.reject(error)
    );
  }

  axios.interceptors.response.use(
    response => response,
    (error) => {
      const { response: { data, status }} = error;
      // Do something with response error
      if (status === 401) {
        store.dispatch(actions.logoutSuccess());
        // eslint-disable-next-line no-console
        console.log(`[HTTPClient] - ${status} - Session expired.`, data);
      }
      return Promise.reject(error);
    },
  );

  Object.keys(config).forEach((key) => {
    axios.defaults[key] = config[key];
  });

  // cancellable is our custom method and is not part of axios API
  axios.cancellable = createCancellableRequest(axios);

  return axios;
}
