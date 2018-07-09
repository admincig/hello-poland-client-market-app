import Expo from 'expo';

const Facebook = Expo.Facebook;

export async function logInWithReadPermissionsAsync(appId, options) {
  try {
    const response = await Facebook.logInWithReadPermissionsAsync(appId, {
      ...options,
    });

    if (response.type === 'success') {
      return {
        socialMediaAccessToken: response.token,
        type: response.type,
      };
    }
  } catch (e) {
    return {
      error: true,
      message: e,
    };
  }

  return { cancelled: true };
}
