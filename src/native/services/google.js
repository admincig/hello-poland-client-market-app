import Expo from 'expo';

export async function signInWithGoogleAsync(authConfig) {
  const Google = Expo.Google;

  try {
    const response = await Google.logInAsync(authConfig);

    if (response.type === 'success') {
      return response;
    }
  } catch(e) {
    return {
      error: true,
      message: e,
    };
  }

  return { cancelled: true };
}
