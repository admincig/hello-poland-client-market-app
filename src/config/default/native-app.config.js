const host = 'http://api.hello-poland.pl';

export default {
  host,
  http: {
    baseURL: `${host}/api/v1`,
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
      saveBankCredentials : true,
      readSmsPasswords : true,
      enableBanksRwd : true,
      banksRwdConfigUrl : "https://bh.przelewy24.pl/p24lib/getdata2.php",
    },
    transactionParams: {
      // crc: 'ee0c1a05174cdbbc',
      crc: '611e97ebd30f7be3',
      merchantId: 71852,
      urlStatus: `${host}/api/v1/orders/{hash}/ackPayment`
    },
  },
  facebook: {
    auth: {
      appId: '146440259361558',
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
      androidStandaloneAppClientId: '876214520825-9vun30k1bo423jcsfu38ddjcs5jmkfq6.apps.googleusercontent.com',
      iosStandaloneAppClientId: '876214520825-jsnb7u85kle6rnafonvitlq9n0ill06p.apps.googleusercontent.com',
      webClientId: '876214520825-eodmqsked29157pqispetrmabrv6dd8m.apps.googleusercontent.com',
      scopes: [
        'email',
        'profile',
      ],
    },
  },
};
