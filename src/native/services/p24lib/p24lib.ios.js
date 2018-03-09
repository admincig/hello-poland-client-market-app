import { NativeModules } from 'react-native';

const { P24LibModule } = NativeModules;

const {
  startExpressWithParams,
  startTrnDirectWithParams,
  startTrnRequestWithParams,
} = P24LibModule;

export default {
  startExpress: startExpressWithParams,
  startTrnDirect: startTrnDirectWithParams,
  startTrnRequest: startTrnRequestWithParams,
};
