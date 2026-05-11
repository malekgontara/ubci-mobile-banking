// app.config.js
import 'dotenv/config';
export default {
  expo: {
    name: 'UBCI App',
    slug: 'pfe_ubci',
    version: '1.0.0',
    API_URL: process.env.url,
    orientation: 'portrait',
    scheme: 'pfeubci',
    icon: './assets/images/logoubci.png',
    userInterfaceStyle: 'automatic',
    sdkVersion: '53.0.0',
    newArchEnabled: true,
    developmentClient: {
      enabled: true,
    },
    ios: {
        package: 'com.chaima03.pfe_ubci',
  edgeToEdgeEnabled: true,
  useNextNotificationsApi: true, // 
  adaptiveIcon: {
    foregroundImage: './assets/images/logoubci.png',
    backgroundColor: '#ffffff',
    },
  },
   android: {
  package: 'com.chaima03.pfe_ubci',
  edgeToEdgeEnabled: true,
  useNextNotificationsApi: true, // 
  adaptiveIcon: {
    foregroundImage: './assets/images/logoubci.png',
    backgroundColor: '#ffffff',
  },
},

    web: {
      bundler: 'metro',
      output: 'static',
      favicon: './assets/images/logoubci.png',
    },
"extra": {
  "API_URL": "http://<TON-IP-LOCAL>:3000"
},
    plugins: [
      'expo-router',
      [
        'expo-splash-screen',
        {
          image: './assets/images/logoubci.png',
          imageWidth: 200,
          resizeMode: 'contain',
          backgroundColor: '#ffffff',
        },
      ],
      'expo-localization',
      'expo-mail-composer',
      'expo-notifications',
    ],
    experiments: {
      typedRoutes: true,
    },
    owner: 'chaima03',
  },
};
