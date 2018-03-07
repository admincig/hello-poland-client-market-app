package host.exp.exponent;

import android.content.Context;
import android.support.multidex.MultiDex;

import com.facebook.react.ReactPackage;

import java.util.Arrays;
import java.util.List;

// Needed for `react-native link`
import com.oblador.vectoricons.VectorIconsPackage;
import pl.p24Lib.P24LibReactPackage;

public class MainApplication extends ExpoApplication {

  @Override
  public boolean isDebug() {
    return BuildConfig.DEBUG;
  }

  // Needed for `react-native link`
  public List<ReactPackage> getPackages() {
    return Arrays.<ReactPackage>asList(
      // Add your own packages here!
      // TODO: add native modules!

      // Needed for `react-native link`
//      new MainReactPackage(),
        new P24LibReactPackage(),
        new VectorIconsPackage()
    );
  }
  @Override
  protected void attachBaseContext(Context base) {
    super.attachBaseContext(base);
    MultiDex.install(this);
  }
  @Override
  public String gcmSenderId() {
    return getString(R.string.gcm_defaultSenderId);
  }

  @Override
  public boolean shouldUseInternetKernel() {
    return BuildVariantConstants.USE_INTERNET_KERNEL;
  }
}
