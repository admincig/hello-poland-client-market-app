import axios from 'axios';
import { actions } from '../redux/auth';
import createCancellableRequest from './request';

export default function createHttpClient(store, config = {}) {
  axios.interceptors.response.use(
    response => response,
    (error) => {
      // Do something with response error
      if (error.response.status === 401) {
        store.dispatch(actions.logoutSuccess());
        // eslint-disable-next-line no-alert
        alert('Sesja wygasła');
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
