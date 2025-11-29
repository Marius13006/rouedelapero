// @ts-check

/** @type {import('@capacitor/cli').Config} */
const config = {
  appId: 'com.drinkwheel.app',
  appName: 'Drink Wheel',
  webDir: 'dist',
  bundledWebRuntime: false,
  server: {
    url: 'http://localhost:3000',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1000,
      backgroundColor: "#FFFFFF",
      showSpinner: false,
      androidSpinnerStyle: "large",
      iosSpinnerStyle: "small",
      spinnerColor: "#999999",
      splashFullScreen: true,
      splashImmersive: true
    },
    PushNotifications: {
      presentationOptions: ["badge", "sound", "alert"]
    }
  },
  android: {
    allowMixedContent: true,
    captureInput: true,
    webContentsDebuggingEnabled: true
  },
  ios: {
    contentInset: "always",
    cordovaSwiftVersion: "5.0",
    minVersion: "13.0",
    backgroundColor: "#FFFFFF"
  }
}

export default config;