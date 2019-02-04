import axios from 'axios';
import cancellableRequest from '@fream/axios-commons/cancellableRequest';
import errorInterceptor from '@fream/axios-commons/interceptors/errorInterceptor';
import errorLogInterceptor from '@fream/axios-commons/interceptors/errorLogInterceptor';
import requestLogInterceptor from '@fream/axios-commons/interceptors/requestLogInterceptor';
import responseLogInterceptor from '@fream/axios-commons/interceptors/responseLogInterceptor';
import JWTHTTPUnauthorizedInterceptor from '@fream/axios-commons/interceptors/JWTHTTPUnauthorizedInterceptor';
import JWTInterceptor from '@fream/axios-commons/interceptors/JWTInterceptor';
import {
  actions as profileActions,
  selectors as profileSelectors,
} from '@hello-poland/commons/redux/profile';
import config from '../../config/native.config';

const requestInterceptors = [
  {
    redux: {
      selectors: profileSelectors,
    },
    reject: errorInterceptor,
    resolve: JWTInterceptor,
  },
];

const responseInterceptors = [
  {
    redux: {
      actions: profileActions,
      selectors: profileSelectors,
    },
    reject: JWTHTTPUnauthorizedInterceptor,
    resolve: response => response,
  },
];

if (__DEV__) {
  requestInterceptors.push({
    reject: errorLogInterceptor('[Request Error]'),
    resolve: requestLogInterceptor,
  });

  responseInterceptors.push({
    reject: errorLogInterceptor('[Response Error]'),
    resolve: responseLogInterceptor,
  });
}

/*
 * INITIALIZE
 */

export default function createHTTPClient(store) {
  const instance = axios.create();
  const { axios: axiosConfig } = config.app.public;

  // Configure axios
  Object.entries(axiosConfig).forEach(([key, value]) => {
    instance.defaults[key] = value;
  });

  // Add request cancellation capabilities (not part of Axios API)
  instance.cancellable = cancellableRequest;

  // Initialize interceptors
  if (responseInterceptors.length) {
    responseInterceptors.forEach(({ redux, reject, resolve }) => {
      instance.interceptors.response.use(
        args => resolve(JSON.parse(JSON.stringify({ ...args, store, redux }))),
        args => reject({
          ...args, store, redux, axiosConfig,
        }),
      );
    });
  }

  if (requestInterceptors.length) {
    requestInterceptors.forEach(({ redux, reject, resolve }) => {
      instance.interceptors.request.use(
        args => resolve({ ...args, store, redux }),
        args => reject({ ...args, store, redux }),
      );
    });
  }

  return instance;
}
