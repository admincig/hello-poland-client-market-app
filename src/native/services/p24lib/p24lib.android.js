import { NativeModules } from 'react-native';

const { P24LibModule } = NativeModules;

console.log(P24LibModule);
const { startExpress, startTrnDirect, startTrnRequest } = P24LibModule;

export default {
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
  }
};
