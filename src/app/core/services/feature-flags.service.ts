import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { fetchAndActivate, getBoolean, getRemoteConfig, isSupported } from 'firebase/remote-config';

import { environment } from '../../../environments/environment';
import { ensureFirebaseApp } from '../firebase/firebase-app';

@Injectable({ providedIn: 'root' })
export class FeatureFlagsService {
  private readonly categoryCreationEnabledSubject = new BehaviorSubject<boolean>(true);
  private hasInitialized = false;

  readonly categoryCreationEnabled$ = this.categoryCreationEnabledSubject.asObservable();

  async init(): Promise<void> {
    if (this.hasInitialized) {
      return;
    }

    this.hasInitialized = true;

    try {
      const supported = await isSupported();
      if (!supported) {
        return;
      }

      const app = ensureFirebaseApp(environment.firebase);
      const remoteConfig = getRemoteConfig(app);

      remoteConfig.settings.fetchTimeoutMillis = environment.remoteConfig.fetchTimeoutMillis;
      remoteConfig.settings.minimumFetchIntervalMillis = environment.remoteConfig.minimumFetchIntervalMillis;
      remoteConfig.defaultConfig = {
        enable_category_creation: true
      };

      await fetchAndActivate(remoteConfig);

      this.categoryCreationEnabledSubject.next(
        getBoolean(remoteConfig, 'enable_category_creation')
      );
    } catch {
      this.categoryCreationEnabledSubject.next(true);
    }
  }
}
