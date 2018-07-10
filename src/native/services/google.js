import Expo from 'expo';

export async function signInWithGoogleAsync(authConfig) {
  const Google = Expo.Google;

  try {
    const response = await Google.logInAsync(authConfig);

    if (response.type === 'success') {
      return {
        type: response.type,
        socialMediaAccessToken: response.idToken,
      };
    }
  } catch(e) {
    return {
      error: true,
      message: e,
    };
  }

  return { cancelled: true };
}
