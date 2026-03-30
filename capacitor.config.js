const config = {
  appId: 'com.bookquiz.app',
  appName: 'Book Quiz',
  webDir: 'client',
  server: {
    url: 'http://localhost:4002',
    cleartext: true
  },
  android: {
    allowMixedContent: true,
    captureInput: true,
    webContentsDebuggingEnabled: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#38BDF8",
      showSpinner: true,
      spinnerColor: "#ffffff"
    },
    StatusBar: {
      style: "light",
      backgroundColor: "#0284C7"
    }
  }
};

module.exports = config;