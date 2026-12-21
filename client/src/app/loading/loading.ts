import { Component, inject } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

import { LoadingService } from './loading-service';

@Component({
  selector: 'loading',
  templateUrl: './loading.html',
  styleUrls: ['./loading.scss'],
  imports: [MatProgressSpinner],
})
export class LoadingIndicator {
  private loadingService = inject(LoadingService);

  loading = this.loadingService.loading;
}
