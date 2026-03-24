import { Component } from '@angular/core';

import { FeatureFlagsService } from './core/services/feature-flags.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor(private readonly featureFlagsService: FeatureFlagsService) {
    void this.featureFlagsService.init();
  }
}
