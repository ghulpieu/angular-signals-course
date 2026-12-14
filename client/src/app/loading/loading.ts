import { Component, inject, Signal } from '@angular/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

import { LoadingService } from './loading-service';

@Component({
  selector: 'loading',
  templateUrl: './loading.html',
  styleUrls: ['./loading.scss'],
  imports: [MatProgressSpinner],
})
export class LoadingIndicator {}
