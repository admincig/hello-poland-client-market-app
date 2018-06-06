// const host = 'https://api.hello-poland.pl';
const host = 'https://hpl.fream.pl';

export default {
  host,
  http: {
    baseURL: `${host}/v1`,
  },
  persistance: {
    whitelist: [
      'cart',
      'tickets',
      'user',
    ],
    version: 8,
  },
  p24: {
    settingsParams: {
      saveBankCredentials : false,
      readSmsPasswords : true,
      enableBanksRwd : true,
      banksRwdConfigUrl : "https://bh.przelewy24.pl/p24lib/getdata2.php",
    },
    transactionParams: {
      // crc: 'ee0c1a05174cdbbc',
      crc: '611e97ebd30f7be3',
      merchantId: 71852,
      urlStatus: `${host}/v1/orders/{hash}/ackPayment`
    },
  },
  facebook: {
    auth: {
      appId: '142205959799885',
      options: {
        permissions: [
          'email',
          'public_profile',
          'user_location',
        ],
      },
    },
  },
  google: {
    auth: {
      androidStandaloneAppClientId: '319066854009-4r9h35lq6gipp35e4c650ahqcrui3u03.apps.googleusercontent.com',
      iosStandaloneAppClientId: '319066854009-37dc24k6el5cp5iu9on2ng37j0usi8j7.apps.googleusercontent.com',
      webClientId: '319066854009-hjmsd13qdunboqv3l52mcmq18b6pftmf.apps.googleusercontent.com',
      scopes: [
        'email',
        'profile',
      ],
    },
  },
};
