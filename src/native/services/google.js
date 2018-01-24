import Expo from 'expo';

const Google = Expo.Google;

export async function signInWithGoogleAsync(authConfig) {
  try {
    const result = await Google.logInAsync({
      ...authConfig,
    });

    if (result.type === 'success') {
      return result;
    }
  } catch(e) {
    return { error: true };
  }

  return { cancelled: true };
}
