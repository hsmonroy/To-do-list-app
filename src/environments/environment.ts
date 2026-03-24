// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  firebase: {
    apiKey: 'AIzaSyA138y2ClGxDS7AS5nPGnxte0AJUvG3RDs',
    authDomain: 'todo-list-app-5d982.firebaseapp.com',
    projectId: 'todo-list-app-5d982',
    storageBucket: 'todo-list-app-5d982.firebasestorage.app',
    messagingSenderId: '800969920672',
    appId: '1:800969920672:web:25a010cb8f77999aba79c5',
    measurementId: 'G-5F1JZMS036'
  },
  remoteConfig: {
    fetchTimeoutMillis: 5000,
    minimumFetchIntervalMillis: 5 * 60 * 1000
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
