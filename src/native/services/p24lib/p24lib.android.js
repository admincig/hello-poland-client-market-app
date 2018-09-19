import { NativeModules } from 'react-native';

const { P24LibModule } = NativeModules;

const { setCertificatePinningEnabled, startExpress, startTrnDirect, startTrnRequest } = P24LibModule;

export default {
  setCertificatePinningEnabled,
  startExpressWithParams: async (expressParams, callback) => {
    const {
      errorCode,
      isCanceled,
      isSuccess,
    } = await startExpress(expressParams);

    callback(isSuccess, isCanceled, errorCode);
  },
  startTrnDirectWithParams: async (trnDirectParams, callback) => {
    const {
      errorCode,
      isCanceled,
      isSuccess,
    } = await startTrnDirect(trnDirectParams);

    callback(isSuccess, isCanceled, errorCode);
  },
  startTrnRequestWithParams: async (trnRequestParams, callback) => {
    const {
      errorCode,
      isCanceled,
      isSuccess,
    } = await startTrnRequest(trnRequestParams);

    callback(isSuccess, isCanceled, errorCode);
  },
  version: '3.1.0',
};
