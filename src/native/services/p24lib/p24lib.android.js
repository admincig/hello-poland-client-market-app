import { NativeModules } from 'react-native';

const { P24LibModule } = NativeModules;

const { setCertificatePinningEnabled, startExpress, startTrnDirect, startTrnRequest } = P24LibModule;

export default {
  setCertificatePinningEnabled,
  startExpressWithParams: async (trnRequestParams, callback) => {
    const {
      errorCode,
      isCanceled,
      isSuccess,
    } = await startExpress(trnRequestParams);

    callback(isSuccess, isCanceled, errorCode);
  },
  startTrnDirectWithParams: async (trnRequestParams, callback) => {
    const {
      errorCode,
      isCanceled,
      isSuccess,
    } = await startTrnDirect(trnRequestParams);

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
