import Expo from 'expo';

const Facebook = Expo.Facebook;

export async function logInWithReadPermissionsAsync(appId, options) {
  try {
    const result = await Facebook.logInWithReadPermissionsAsync(appId, {
      ...options,
    });

    debugger;
    if (result.type === 'success') {
      return result;
    }
  } catch (e) {
    return { error: true };
  }

  return { cancelled: true };
}
