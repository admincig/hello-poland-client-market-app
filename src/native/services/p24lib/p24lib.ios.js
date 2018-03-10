import { NativeModules } from 'react-native';

const {
  P24LibModule: {
    startExpressWithParams,
    startTrnDirectWithParams,
    startTrnRequestWithParams,
  }
} = NativeModules;

export default {
  startExpress: (trnRequestParams) => {
    return new Promise((resolve, reject) => {
      startExpressWithParams(
        trnRequestParams,
        (success, cancel, error) => {
          if (success) {
            console.log("Transfer success");
          } else if(cancel) {
            console.log("Transfer canceled");
          } else {
            console.log("Transfer error. Code: " + error);
          }
        }
      );
    });
  },
  startTrnDirect: (trnRequestParams) => {
    return new Promise((resolve, reject) => {
      startTrnDirectWithParams(
        trnRequestParams,
        (success, cancel, error) => {
          if (success) {
            console.log("Transfer success");
          } else if(cancel) {
            console.log("Transfer canceled");
          } else {
            console.log("Transfer error. Code: " + error);
          }
        }
      );
    });
  },
  startTrnRequest: (trnRequestParams) => {
    return new Promise((resolve, reject) => {
      startTrnRequestWithParams(
        trnRequestParams,
        (success, cancel, error) => {
          if (success) {
            console.log("Transfer success");
          } else if(cancel) {
            console.log("Transfer canceled");
          } else {
            console.log("Transfer error. Code: " + error);
          }
        }
      );
    });
  }
};
