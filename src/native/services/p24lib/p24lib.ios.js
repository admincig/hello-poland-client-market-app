import { NativeModules } from 'react-native';

const { P24LibModule } = NativeModules;

export default {
  ...P24LibModule,
  version: '3.0.4',
};
