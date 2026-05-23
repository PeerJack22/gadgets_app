import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'Gadgets',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchShowDuration: 3500,  // cuánto tiempo se muestra (ms)
      backgroundColor: '#290b55',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP'
    }
  }
};
export default config;

