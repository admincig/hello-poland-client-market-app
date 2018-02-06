const host = 'http://api.hello-poland.pl';

export default {
  host,
  http: {
    baseURL: `${host}/api/v1`,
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
      androidClientId: '876214520825-9vun30k1bo423jcsfu38ddjcs5jmkfq6.apps.googleusercontent.com',
      // androidClientId: '876214520825-se50aq1jerrri6m50eieijobbs9ji4ij.apps.googleusercontent.com',
      iosClientId: '876214520825-jsnb7u85kle6rnafonvitlq9n0ill06p.apps.googleusercontent.com',
      // iosClientId: '876214520825-8q9p0e30b9t3c3h3i6dl5pp3emjegfr9.apps.googleusercontent.com',
      webClientId: '876214520825-eodmqsked29157pqispetrmabrv6dd8m.apps.googleusercontent.com',
      // webClientId: '876214520825-1um0o7pplgtvifrrju5g21l3aknnckkh.apps.googleusercontent.com',
      scopes: [
        'email',
        'profile',
      ],
    },
  },
};
