import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'videojuegos_crud',
  webDir: 'www',
  plugins: {
    SplashScreen: {
      launchShowDuration: 3500,  // cuánto tiempo se muestra (ms)
      backgroundColor: '#ffffff',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP'
    }
  }
};
export default config;

