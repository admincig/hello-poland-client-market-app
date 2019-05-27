import { AccessToken, LoginManager } from 'react-native-fbsdk';

export async function logInWithReadPermissionsAsync(permissions) {
  try {
    const response = await LoginManager.logInWithReadPermissions(permissions);
    const token = await AccessToken.getCurrentAccessToken();

    // debugger;
    if (!response.isCancelled) {
      return {
        socialMediaAccessToken: token.accessToken,
        type: 'success',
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
