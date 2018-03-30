import defaults from './default/native.config';

const {
  app: appDefaults,
  redirects,
  views,
} = defaults;

const app = {
  ...appDefaults,
};

if (__DEV__) {
  const host = 'https://hpl.fream.pl';

  app.host = host;
  app.http.baseURL = `${host}/api/v1`;

  app.google.auth.androidStandaloneAppClientId = '876214520825-se50aq1jerrri6m50eieijobbs9ji4ij.apps.googleusercontent.com';
  app.google.auth.iosStandaloneAppClientId = '876214520825-8q9p0e30b9t3c3h3i6dl5pp3emjegfr9.apps.googleusercontent.com';
  app.google.auth.webClientId = '876214520825-1um0o7pplgtvifrrju5g21l3aknnckkh.apps.googleusercontent.com';

  app.p24.transactionParams.crc = '611e97ebd30f7be3';
  app.p24.transactionParams.urlStatus = `${host}/api/v1/orders/{hash}/ackPayment`;
}

export default {
  app,
  redirects,
  views,
};
