import Expo from 'expo';

const Facebook = Expo.Facebook;

export async function logInWithReadPermissionsAsync(appId, options) {
  try {
    const response = await Facebook.logInWithReadPermissionsAsync(appId, {
      ...options,
    });

    const profile = await fetch(`https://graph.facebook.com/me?access_token=${response.token}`);
    const user = await profile.json();

    if (response.type === 'success') {
      return {
        ...response,
        user,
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
