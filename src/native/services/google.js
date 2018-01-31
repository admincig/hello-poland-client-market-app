import Expo from 'expo';

export async function signInWithGoogleAsync(authConfig) {
  const Google = Expo.Google;

  console.log('--2-->');
  try {
    const response = await Google.logInAsync(authConfig);

    if (response.type === 'success') {
      console.log('--3-->');
      return response;
    }
  } catch(e) {
    console.log('signInWithGoogleAsync', e);
    return {
      error: true,
      message: e,
    };
  }

  return { cancelled: true };
}
