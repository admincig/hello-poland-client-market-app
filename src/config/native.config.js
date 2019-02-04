import { Constants } from 'expo';
import defaults from './default/native.config';

function isProduction(releaseChannel = '') {
  const isFeature = releaseChannel.indexOf('feature') !== -1;
  const isStaging = releaseChannel.indexOf('staging') !== -1;

  return !(__DEV__ || isFeature || isStaging);
}

const {
  app: appDefaults,
  redirects,
  views,
} = defaults;

const app = {
  ...appDefaults,
};

const { manifest } = Constants;

if (!isProduction(manifest.releaseChannel)) {
  const host = 'https://hpl.fream.pl';

  app.public.host = `${host}`;
  app.public.axios.baseURL = `${host}/api/v1/market`;

  app.public.google.auth.androidClientId = '319066854009-a8v305sfvacpkdqq7t63v9fvcij3r8ts.apps.googleusercontent.com';
  app.public.google.auth.androidStandaloneAppClientId = '319066854009-a8v305sfvacpkdqq7t63v9fvcij3r8ts.apps.googleusercontent.com';
  app.public.google.auth.iosClientId = '319066854009-vd6lt8aj3373igh6tf9qu78n8krmenme.apps.googleusercontent.com';
  app.public.google.auth.iosStandaloneAppClientId = '319066854009-vd6lt8aj3373igh6tf9qu78n8krmenme.apps.googleusercontent.com';
  app.public.google.auth.webClientId = '319066854009-shv7nogo8kuqa602kp62jhfe74jdkrv2.apps.googleusercontent.com';

  app.public.p24.transactionParams.crc = '611e97ebd30f7be3';
}

export default {
  app,
  redirects,
  views,
};
