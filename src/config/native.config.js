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
  const host = 'https://shpl.fream.pl';

  app.host = host;
  app.http.baseURL = `${host}/api/v1`;
}

export default {
  app,
  redirects,
  views,
};
